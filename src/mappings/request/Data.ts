import type { Data } from "../../types/request.js";
import { Text, object } from "../engine.js";
import Company from "./Company.js";
import Details from "./Details.js";
import Form from "./Form.js";
import Guest from "./Guest.js";
import Payment from "./Payment.js";
import Tracking from "./Tracking.js";

export default object<Data>({
  guest: () => Guest,
  company: () => Company,
  payment: () => Payment,
  note: Text,
  details: () => Details,
  form: () => Form,
  tracking: () => Tracking,
});
