import type { Properties } from "../../types/response.js";
import { Integer, object } from "../engine.js";

export default object<Properties>({
  area: Integer,
  bed_rooms: Integer,
  living_rooms: Integer,
  dining_rooms: Integer,
  bath_rooms: Integer,
  min: Integer,
  max: Integer,
  std: Integer,
  mfp: Integer,
});
