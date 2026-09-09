import type { Season } from "../../types/response.js";
import { object } from "../engine.js";
import DateValue from "../types/Date.js";
import Price from "./Price.js";

export default object<Season>({
  date_start: DateValue,
  date_end: DateValue,
  price: () => Price,
});
