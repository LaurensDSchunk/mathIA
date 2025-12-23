import { lusolve, matrix, multiply, transpose, pinv} from "mathjs";
import { RankingAlgorithm } from "../rankingAlgorithm";
import type { Match, TeamRanking } from "../types";

export class Massey extends RankingAlgorithm {
  name = "Massey";
  description = "Uses massey ranking method";

  calculateRankings(matches: Match[], teams: string[]): TeamRanking[] {
    const M = Array.from({ length: matches.length + 1 }, () =>
      Array(teams.length).fill(0)
    );
    const p = Array(matches.length + 1).fill(0);

    M[matches.length]!.fill(1);
    p[matches.length]! = 0;

    function getTeamIndex(team: string) {
      return teams.findIndex((t) => t === team);
    }

    for (let m = 0; m < matches.length; m++) {
      const match = matches[m]!;

      for (const team of match.redTeams) {
        M[m]![getTeamIndex(team)] = 1;
      }

      for (const team of match.blueTeams) {
        M[m]![getTeamIndex(team)] = -1;
      }

      p[m] = match.redScore - match.blueScore;
    }

    const MT = transpose(M);
    const MTM = multiply(MT, M) as any;
    const MTp = multiply(MT, p) as any;

    const data = lusolve(matrix(MTM), matrix(MTp));

    const rankings = teams.map((team, i) => {
      return { team, score: data.get([i, 0]) };
    });

    return rankings
      .sort((a, b) => b.score - a.score)
      .map((s, i) => ({ teamKey: s.team, rank: i }));
  }
}
