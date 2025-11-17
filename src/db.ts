import { Database } from "bun:sqlite";
import type { Match } from "./types";

export const db = new Database("database/db.sqlite");

export function getEvents(): string[] {
  const select = db.prepare("SELECT DISTINCT event FROM matches_full");
  const raw = select.all() as { event: string }[];
  return raw.map((a) => a.event);
}

export function getTeamsInEvent(eventKey: string) {
  const select = db.prepare(`
    SELECT DISTINCT team
      FROM (
        SELECT red_team_1 AS team, event FROM matches_full
        UNION ALL
        SELECT red_team_2, event FROM matches_full
        UNION ALL
        SELECT red_team_3, event FROM matches_full
        UNION ALL
        SELECT blue_team_1, event FROM matches_full
        UNION ALL
        SELECT blue_team_2, event FROM matches_full
        UNION ALL
        SELECT blue_team_3, event FROM matches_full
      )
      WHERE event = ?`
    );

  const raw = select.all(eventKey) as { team: string }[];
  return raw.map((a) => a.team);
}

export function getMatchesInEvent(eventKey: string): Match[] {
  const select = db.prepare("SELECT * FROM matches_full where event = ?");
  const raw = select.all(eventKey) as any[];
  return raw.map(match => ({
    key: match.match_key,
    eventKey: match.event,
    compLevel: match.comp_level,
    setNumber: match.set_number,
    matchNumber: match.match_number,
    winningAlliance: match.winning_alliance,
    redScore: match.red_score,
    blueScore: match.blue_score,
    redTeams: [match.red_team_1, match.red_team_2, match.red_team_3],
    blueTeams: [match.blue_team_1, match.blue_team_2, match.blue_team_3],
  }))
}

export function getMatchesForTeamInEvent(teamKey: string, eventKey: string): Match[] {
  const select = db.prepare(`
    SELECT * FROM matches_full
    WHERE event = ? AND (
      red_team_1 = ? OR red_team_2 = ? OR red_team_3 = ?
      OR blue_team_1 = ? OR blue_team_2 = ? OR blue_team_3 = ?
    )
  `);
  const raw = select.all(eventKey, teamKey, teamKey, teamKey, teamKey, teamKey, teamKey) as any[];
  return raw.map(match => ({
    key: match.match_key,
    eventKey: match.event,
    compLevel: match.comp_level,
    setNumber: match.set_number,
    matchNumber: match.match_number,
    winningAlliance: match.winning_alliance,
    redScore: match.red_score,
    blueScore: match.blue_score,
    redTeams: [match.red_team_1, match.red_team_2, match.red_team_3],
    blueTeams: [match.blue_team_1, match.blue_team_2, match.blue_team_3],
  }))
}

export function getEliminationResultsInEvent(eventKey: string): {winners: string[], losers: string[]}[] {
  const matches = getMatchesInEvent(eventKey).filter(m => m.compLevel !== 'qm' && m.compLevel !== 'f');
  const finalsMatches = getMatchesInEvent(eventKey).filter(m => m.compLevel === 'f');
  const result = [];

  for (let match of matches) {
    if (match.winningAlliance === "red") {
      result.push({
        winners: match.redTeams,
        losers: match.blueTeams
      });
    } else if (match.winningAlliance === "blue") {
      result.push({
        winners: match.blueTeams,
        losers: match.redTeams
      });
    }
  }

  let redWins = 0;
  let blueWins = 0;
  
  for (let match of finalsMatches) {
    if (match.winningAlliance === "red") {
      redWins++;
    }
    if (match.winningAlliance === "blue") {
      blueWins++;
    }
  }

  const redAlliance = finalsMatches[0]!.redTeams;
  const blueAlliance = finalsMatches[0]!.blueTeams;
  if (redWins > blueWins) {
    result.push({ winners: redAlliance, losers: blueAlliance });
  } else {
    result.push({ winners: blueAlliance, losers: redAlliance });
  }

  return result;
}