import type { Logging } from "../../types/request.js";
import { Text, object } from "../engine.js";

export default object<Logging>({
  step: Text,
});
