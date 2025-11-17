import {
  getEliminationResultsInEvent,
  getEvents,
  getMatchesInEvent,
  getTeamsInEvent,
} from "./db";
import type { Match, TeamRanking } from "./types";

export abstract class RankingAlgorithm {
  abstract name: string;
  abstract description: string;

  abstract calculateRankings(matches: Match[], teams: string[]): TeamRanking[];

  calculateAccuracy(): number {
    const events = getEvents();
    let totalCorrect = 0;
    let totalCount = 0;

    for (const event of events) {
      const matches = getEliminationResultsInEvent(event);
      const rankings = this.calculateRankings(
        getMatchesInEvent(event),
        getTeamsInEvent(event)
      ).sort((a, b) => a.rank - b.rank);

      let correct = 0;
      let count = 0;

      for (const match of matches) {
        const winningAverageRank =
          rankings
            .filter((r) => match.winners.includes(r.teamKey))
            .reduce((sum, r) => sum + r.rank, 0) / 3;
        const losingAverageRank =
          rankings
            .filter((r) => match.losers.includes(r.teamKey))
            .reduce((sum, r) => sum + r.rank, 0) / 3;

        if (winningAverageRank < losingAverageRank) correct++;
        count++;
      }

      console.log(`${event} accuracy: ${correct / count}`);

      totalCorrect += correct;
      totalCount += count;
    }

    return totalCorrect / totalCount;
  }
}
