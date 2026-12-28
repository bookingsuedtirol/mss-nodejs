import type { SearchAvailability } from "../../types/request.js";
import { Integer, list, object } from "../engine.js";
import DateValue from "../types/Date.js";

export default object<SearchAvailability>({
  date_from: DateValue,
  date_to: DateValue,
  offer_id: list(Integer),
  room_id: list(Integer),
});
