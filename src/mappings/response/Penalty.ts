import type { Penalty } from "../../types/response.js";
import { Integer, object } from "../engine.js";
import DateValue from "../types/Date.js";

export default object<Penalty>({
  percent: Integer,
  datefrom: DateValue,
  daysarrival: Integer,
});
