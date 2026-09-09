import type { Room } from "../../types/request.js";
import { Integer, list, object } from "../engine.js";

export default object<Room>({
  offer_id: Integer,
  room_id: Integer,
  service: Integer,
  room_type: Integer,
  room_seq: Integer,
  person: list(Integer),
});
