import type { Stars } from "../../types/request.js";
import { Double, object } from "../engine.js";

export default object<Stars>({
  min: Double,
  max: Double,
});
