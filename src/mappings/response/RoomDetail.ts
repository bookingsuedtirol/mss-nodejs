import type { RoomDetail } from "../../types/response.js";
import { Text, object } from "../engine.js";

export default object<RoomDetail>({
  number: Text,
  availability: Text,
});
