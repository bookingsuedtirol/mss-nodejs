import type { PaymentTerm } from "../../types/response.js";
import { Integer, Text, object } from "../engine.js";
import Bank from "./Bank.js";

export default object<PaymentTerm>({
  id: Integer,
  owner_id: Integer,
  methods: Integer,
  prepayment: Integer,
  ccards: Integer,
  priority: Integer,
  bank: () => Bank,
  description: Text,
});
