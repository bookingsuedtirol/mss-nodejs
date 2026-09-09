import type { Request } from "../../types/request.js";
import { object } from "../engine.js";
import Data from "./Data.js";
import Logging from "./Logging.js";
import Options from "./Options.js";
import Order from "./Order.js";
import Search from "./Search.js";

export default object<Request>({
  search: () => Search,
  options: () => Options,
  order: () => Order,
  data: () => Data,
  logging: () => Logging,
});
