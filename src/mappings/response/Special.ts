import type { Special } from "../../types/response.js";
import { Integer, Text, list, object, wrapped } from "../engine.js";
import Bool from "../types/Boolean.js";
import DateValue from "../types/Date.js";
import HtmlText from "../types/NormalizedHTMLString.js";
import Hotel from "./Hotel.js";
import Picture from "./Picture.js";
import Price from "./Price.js";
import Season from "./Season.js";
import Theme from "./Theme.js";

export default object<Special>({
  offer_id: Integer,
  status: Integer,
  valid: Bool,
  offer_typ: Integer,
  special_typ: Integer,
  special_premium: Integer,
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
  pers_age_min: Integer,
  child_age_min: Integer,
  child_age_max: Integer,
  adult_age_min: Integer,
  valid_start: DateValue,
  valid_end: DateValue,
  title: Text,
  description: HtmlText,
  hotels: wrapped(
    "hotels",
    list(() => Hotel),
  ),
  seasons: wrapped(
    "seasons",
    list(() => Season),
  ),
  services: wrapped("services", list(Integer)),
  inclusive: wrapped(
    "inclusive",
    list(() => Price),
  ),
  pictures: wrapped(
    "pictures",
    list(() => Picture),
  ),
  themes: wrapped(
    "themes",
    list(() => Theme),
  ),
});
