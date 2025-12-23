import { RankingAlgorithm } from "../rankingAlgorithm";
import type { Match, TeamRanking } from "../types";

export class BasicAverage extends RankingAlgorithm {
  name = "Basic average"
  description = "averages team points"

  calculateRankings(matches: Match[], teams: string[]): TeamRanking[] {
    const teamResults = []

    for (const team of teams) {
      let total = 0;
      let count = 0;

      for (const match of matches) {
        if (!match.blueTeams.includes(team) && !match.redTeams.includes(team)) continue;

        const allianceScore = match.blueTeams.includes(team) ? match.blueScore : match.redScore;

        total += allianceScore;
        count++;
      }
      
      teamResults.push({teamKey: team, score: total / count});
    }

    return teamResults.sort((a,b) => b.score - a.score).map((s, i) => ({teamKey: s.teamKey, rank: i}));
  }
}