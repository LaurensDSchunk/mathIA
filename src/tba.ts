import "dotenv/config"
import { db } from "./db";

const TBA_API_KEY = process.env.TBA_API_KEY!;

export async function loadDataFromEvent(eventKey: string) {
  const allianceInsert = db.prepare("INSERT INTO alliances (score, team_1, team_2, team_3) VALUES (?, ?, ?, ?) RETURNING id");
  const matchInsert = db.prepare("INSERT INTO matches (key, event_id, comp_level, set_number, match_number, red_alliance, blue_alliance, winning_alliance) VALUES (?, ?, ? ,? ,?, ?, ?, ?)")

  const response = await fetch(`https://www.thebluealliance.com/api/v3/event/${eventKey}/matches`, {
    headers: {
      "X-TBA-Auth-Key": TBA_API_KEY
    }
  })

  const data = await response.json() as any[];

  for (const match of data) {
    const blueAlliance = match.alliances.blue;
    const blueResult = allianceInsert.get(blueAlliance.score, ...blueAlliance.team_keys) as any;
    const blueId = blueResult.id;
    const redAlliance = match.alliances.red;
    const redResult = allianceInsert.get(redAlliance.score, ...redAlliance.team_keys) as any;
    const redId = redResult.id
    const winningAlliance = blueAlliance.score === redAlliance.score ? "" : (blueAlliance.score > redAlliance.score ? "blue": "red")

    matchInsert.run(match.key, eventKey, match.comp_level, match.set_number, match.match_number, redId, blueId, winningAlliance);
  }
}