import type { Header } from "../../types/request.js";
import { object, textAs } from "../engine.js";
import Credentials from "./Credentials.js";
import Paging from "./Paging.js";

export default object<Header>({
  credentials: () => Credentials,
  method: textAs(),
  paging: () => Paging,
});
