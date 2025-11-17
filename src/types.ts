export type Match = {
  key: string,
  eventKey: string,
  compLevel: 'qm' | 'ef' | 'qf' | 'sf' | 'f',
  setNumber: number,
  matchNumber: number,

  winningAlliance: "red" | "blue" | "",
  redScore: number,
  blueScore: number,

  redTeams: string[],
  blueTeams: string[]
}

export type TeamRanking = {
  teamKey: string,
  rank: number,
}

