import type { RoomPrice } from "../../types/response.js";
import { Integer, list, object, wrapped } from "../engine.js";
import Price from "./Price.js";

export default object<RoomPrice>({
  room_id: Integer,
  room_seq: Integer,
  offer_id: Integer,
  price_details: wrapped(
    "price_details",
    list(() => Price),
  ),
  price_total: () => Price,
  price_inclusive: () => Price,
});
