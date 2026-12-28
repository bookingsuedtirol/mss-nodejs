import type { Day } from "../../types/response.js";
import { Integer, list, object, wrapped } from "../engine.js";
import DateValue from "../types/Date.js";
import Restriction from "./Restriction.js";

export default object<Day>({
  date: DateValue,
  free: Integer,
  restrictions: wrapped(
    "restrictions",
    list(() => Restriction),
  ),
});
