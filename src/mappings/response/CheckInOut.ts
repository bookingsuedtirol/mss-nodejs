import type { CheckInOut } from "../../types/response.js";
import { Text, object } from "../engine.js";

export default object<CheckInOut>({
  from: Text,
  to: Text,
});
