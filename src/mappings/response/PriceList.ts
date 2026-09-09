import type { PriceList } from "../../types/response.js";
import { Integer, Text, list, object } from "../engine.js";
import Season from "./Season.js";

export default object<PriceList>({
  offer_id: Integer,
  offer_typ: Integer,
  offer_base_id: Integer,
  special_typ: Integer,
  prl_mode: Integer,
  prl_unit: Integer,
  days_arrival: Integer,
  days_departure: Integer,
  days_dur_min: Integer,
  days_dur_max: Integer,
  days_arrival_min: Integer,
  days_arrival_max: Integer,
  children_min: Integer,
  children_max: Integer,
  adults_min: Integer,
  adults_max: Integer,
  title: Text,
  season: list(() => Season),
});
