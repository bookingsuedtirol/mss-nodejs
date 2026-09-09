import type { Rating } from "../../types/response.js";
import { Double, Integer, Text, object } from "../engine.js";
import DateValue from "../types/Date.js";

export default object<Rating>({
  id: Text,
  provider: Text,
  value: Double,
  count: Integer,
  date: DateValue,
});
