import { BasicAverage } from "./algos/basicAverage";
import { getEvents, getMatchesForTeamInEvent, getMatchesInEvent, getTeamsInEvent } from "./db";
import { loadDataFromEvent } from "./tba";

/*
const events = [
  "2025arc",
  "2025cur",
  "2025dal",
  "2025gal",
  "2025hop",
  "2025joh",
  "2025mil",
  "2025new"
]

events.forEach(async (eventKey) => {
  await loadDataFromEvent(eventKey);
});
*/

const algo = new BasicAverage();
console.log(algo.calculateAccuracy());
