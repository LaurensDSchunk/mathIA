CREATE TABLE matches (
  key TEXT PRIMARY KEY,
  event_id TEXT NOT NULL,
  comp_level TEXT NOT NULL CHECK (comp_level IN ('qm', 'ef', 'qf', 'sf', 'f')),
  set_number INTEGER NOT NULL,
  match_number INTEGER NOT NULL,
  red_alliance INTEGER NOT NULL,
  blue_alliance INTEGER NOT NULL,
  winning_alliance TEXT CHECK (winning_alliance IN ('', 'red', 'blue'))
);

CREATE TABLE alliances (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  score INTEGER NOT NULL,
  team_1 TEXT NOT NULL ,
  team_2 TEXT NOT NULL,
  team_3 TEXT NOT NULL
);

CREATE VIEW matches_full AS
SELECT
  matches.key AS match_key,
  matches.event_id AS event,
  matches.comp_level,
  matches.set_number,
  matches.match_number,
  matches.red_alliance AS red_alliance_id,
  matches.blue_alliance AS blue_alliance_id,
  matches.winning_alliance,
  red.id AS red_id,
  red.score AS red_score,
  red.team_1 AS red_team_1,
  red.team_2 AS red_team_2,
  red.team_3 AS red_team_3,
  blue.id AS blue_id,
  blue.score AS blue_score,
  blue.team_1 AS blue_team_1,
  blue.team_2 AS blue_team_2,
  blue.team_3 AS blue_team_3
FROM matches
JOIN alliances AS red  ON matches.red_alliance  = red.id
JOIN alliances AS blue ON matches.blue_alliance = blue.id;