import type { Channel } from "../../types/response.js";
import { Decimal, Text, list, object, wrapped } from "../engine.js";
import CancelPolicy from "./CancelPolicy.js";
import Offer from "./Offer.js";
import PaymentTerm from "./PaymentTerm.js";
import Price from "./Price.js";
import Room from "./Room.js";
import RoomPrice from "./RoomPrice.js";

export default object<Channel>({
  channel_id: Text,
  offer_description: wrapped(
    "offer_description",
    list(() => Offer),
  ),
  room_price: wrapped(
    "room_price",
    list(() => RoomPrice),
  ),
  room_description: wrapped(
    "room_description",
    list(() => Room),
  ),
  service_price: wrapped(
    "service_price",
    list(() => Price),
  ),
  from_price: Decimal,
  base_price: wrapped(
    "base_price",
    list(() => Price),
  ),
  cancel_policies: wrapped(
    "cancel_policies",
    list(() => CancelPolicy),
  ),
  payment_terms: wrapped(
    "payment_terms",
    list(() => PaymentTerm),
  ),
});
