import type { Validity } from "../../types/request.js";
import { Integer, list, object } from "../engine.js";
import Bool from "../types/Boolean.js";
import DateValue from "../types/Date.js";
import Room from "./Room.js";

export default object<Validity>({
  valid: Bool,
  offers: Bool,
  arrival: DateValue,
  departure: DateValue,
  service: Integer,
  room: list(() => Room),
});
