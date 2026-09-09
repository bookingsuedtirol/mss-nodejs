import type { Options } from "../../types/request.js";
import { Integer, object } from "../engine.js";
import Bool from "../types/Boolean.js";
import DateValue from "../types/Date.js";

export default object<Options>({
  hotel_details: Integer,
  offer_details: Integer,
  room_details: Integer,
  special_details: Integer,
  picture_date: DateValue,
  lts_bookable: Integer,
  get_availability: Bool,
  get_restrictions: Bool,
  get_roomdetails: Bool,
  base_price: Integer,
  pricelist_details: Integer,
});
