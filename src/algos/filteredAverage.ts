import { RankingAlgorithm } from "../rankingAlgorithm";
import type { Match, TeamRanking } from "../types";

export class FilteredAverage extends RankingAlgorithm {
  name = "Filtered average";
  description = "Removes outliers";

  calculateRankings(matches: Match[], teams: string[]): TeamRanking[] {
    const teamResults = [];

    for (const team of teams) {
      const scores = [];

      for (const match of matches) {
        if (!match.blueTeams.includes(team) && !match.redTeams.includes(team))
          continue;

        const allianceScore = match.blueTeams.includes(team)
          ? match.blueScore
          : match.redScore;
        scores.push(allianceScore);
      }

      const sorted = scores.sort((a, b) => a - b);

      function median(nums: number[]) {
        const n = nums.length;
        const mid = Math.floor(n / 2);

        if (n % 2 === 0) {
          return (nums[mid - 1]! + nums[mid]!) / 2;
        } else {
          return nums[mid];
        }
      }

      const Q2 = median(sorted)!;

      let lower: number[];
      let upper: number[];

      if (sorted.length % 2 === 0) {
        // even number → split evenly
        const mid = sorted.length / 2;
        lower = sorted.slice(0, mid);
        upper = sorted.slice(mid);
      } else {
        // odd number → exclude the median
        const mid = Math.floor(sorted.length / 2);
        lower = sorted.slice(0, mid);
        upper = sorted.slice(mid + 1);
      }

      const Q1 = median(lower)!;
      const Q3 = median(upper)!;
      const IQR = Q3 - Q1;
      const bound = 2;
      const upperBound = Q3 + bound * IQR;
      const lowerBound = Q1 - bound * IQR;

      const filteredScores = scores.filter(
        (s) => s >= lowerBound && s <= upperBound
      );
      const avg =
        filteredScores.reduce((prev, cur) => cur + prev) /
        filteredScores.length;

      teamResults.push({ teamKey: team, score: avg });
    }
    return teamResults
      .sort((a, b) => b.score - a.score)
      .map((s, i) => ({ teamKey: s.teamKey, rank: i }));
  }
}
