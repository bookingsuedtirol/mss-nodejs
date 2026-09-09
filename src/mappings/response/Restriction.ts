import type { Restriction } from "../../types/response.js";
import { Integer, object } from "../engine.js";

export default object<Restriction>({
  obj_id: Integer,
  service: Integer,
  arrival: Integer,
  departure: Integer,
  min: Integer,
  min_arrival: Integer,
  max: Integer,
  max_arrival: Integer,
  close: Integer,
  children_min: Integer,
  children_max: Integer,
  holes: Integer,
  days_arrival_min: Integer,
  days_arrival_max: Integer,
  pers_age_min: Integer,
});
