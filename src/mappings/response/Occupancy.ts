import type { Occupancy } from "../../types/response.js";
import { Integer, object } from "../engine.js";

export default object<Occupancy>({
  min: Integer,
  max: Integer,
  std: Integer,
  mfp: Integer,
});
