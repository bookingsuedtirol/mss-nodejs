import type { LTSData } from "../../types/response.js";
import { Integer, object } from "../engine.js";

export default object<LTSData>({
  A0Ene: Integer,
  A0MTV: Integer,
  A0Rep: Integer,
});
