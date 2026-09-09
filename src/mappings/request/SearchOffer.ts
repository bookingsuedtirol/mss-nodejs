import type { SearchOffer } from "../../types/request.js";
import { Integer, list, object } from "../engine.js";
import DateValue from "../types/Date.js";
import Room from "./Room.js";

export default object<SearchOffer>({
  arrival: DateValue,
  departure: DateValue,
  service: Integer,
  room: list(() => Room),
  feature: Integer,
  theme: Integer,
});
