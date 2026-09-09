import type { Room } from "../../types/response.js";
import { Decimal, Integer, Text, list, object, wrapped } from "../engine.js";
import NlToBr from "../types/NlToBr.js";
import Day from "./Day.js";
import Feature from "./Feature.js";
import Occupancy from "./Occupancy.js";
import Picture from "./Picture.js";
import Price from "./Price.js";
import PriceList from "./PriceList.js";
import Properties from "./Properties.js";
import RoomDetail from "./RoomDetail.js";

export default object<Room>({
  room_id: Integer,
  room_lts_id: Text,
  service: Integer,
  room_type: Integer,
  room_code: Text,
  room_title: Text,
  room_description: Text,
  title: Text,
  description: NlToBr,
  room_persons: Text,
  features: Integer,
  features_view: wrapped(
    "features_view",
    list(() => Feature),
  ),
  room_free: Decimal,
  pictures: wrapped(
    "pictures",
    list(() => Picture),
  ),
  room_price: list(() => Price),
  properties: () => Properties,
  occupancy: () => Occupancy,
  room_numbers: wrapped("room_numbers", list(Text)),
  room_details: wrapped(
    "room_details",
    list(() => RoomDetail),
  ),
  days: wrapped(
    "days",
    list(() => Day),
  ),
  price_from: Decimal,
  pricelist: list(() => PriceList),
});
