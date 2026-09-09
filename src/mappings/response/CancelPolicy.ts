import type { CancelPolicy } from "../../types/response.js";
import { Integer, Text, list, object, wrapped } from "../engine.js";
import Bool from "../types/Boolean.js";
import DateValue from "../types/Date.js";
import Penalty from "./Penalty.js";

export default object<CancelPolicy>({
  id: Integer,
  refundable: Bool,
  refundable_until: DateValue,
  penalties: wrapped(
    "penalties",
    list(() => Penalty),
  ),
  description: Text,
  priority: Text,
});
