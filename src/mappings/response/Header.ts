import type { Header } from "../../types/response.js";
import { Text, object } from "../engine.js";
import Error from "./Error.js";
import Paging from "./Paging.js";

export default object<Header>({
  error: () => Error,
  result_id: Text,
  source: Text,
  paging: () => Paging,
  time: Text,
});
