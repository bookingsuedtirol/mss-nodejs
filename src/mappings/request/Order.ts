import type { Order } from "../../types/request.js";
import { Text, object } from "../engine.js";

export default object<Order>({
  field: Text,
  dir: Text,
});
