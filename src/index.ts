import { BasicAverage } from "./algos/basicAverage";
import { FilteredAverage } from "./algos/filteredAverage";
import { Massey } from "./algos/massey";
import { LimitedMassey } from "./algos/limitedMassey";
import {
  getEvents,
  getMatchesForTeamInEvent,
  getMatchesInEvent,
  getTeamsInEvent,
} from "./db";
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
  "2025new",
  "2024arc",
  "2024cur",
  "2024dal",
  "2024gal",
  "2024hop",
  "2024joh",
  "2024mil",
  "2024new",
  "2023arc",
  "2023cur",
  "2023dal",
  "2023gal",
  "2023hop",
  "2023joh",
  "2023mil",
  "2023new"
]

events.forEach(async (eventKey) => {
  await loadDataFromEvent(eventKey);
});
*/

//console.log(getEvents());

const algo = new LimitedMassey(17);
algo.calculateAccuracy();
