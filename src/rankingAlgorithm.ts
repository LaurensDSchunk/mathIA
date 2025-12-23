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
    let maxAccuracy = 0;
    let minAccuracy = 1;

    for (const event of events) {
      const matches = getEliminationResultsInEvent(event);
      const rankings = this.calculateRankings(
        getMatchesInEvent(event).filter(m => m.compLevel === "qm"), // Only feed in qualifying match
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

      maxAccuracy = Math.max(maxAccuracy, correct / count);
      minAccuracy = Math.min(minAccuracy, correct / count);

      totalCorrect += correct;
      totalCount += count;
    }

    console.log("Algorithm: " + this.name)
    console.log("Min accuracy: ", Math.round(minAccuracy * 1000) / 10 + "%")
    console.log("Max accuracy: ", Math.round(maxAccuracy * 1000) / 10 + "%")
    console.log("Accuracy: ", Math.round((totalCorrect / totalCount) * 1000) / 10 + "%\n")
    return totalCorrect / totalCount;
  }
}
