import type { Payment } from "../../types/request.js";
import { Integer, object } from "../engine.js";
import Bool from "../types/Boolean.js";

export default object<Payment>({
  method: Integer,
  invoice: Bool,
});
