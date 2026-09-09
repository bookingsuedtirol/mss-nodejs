import type { Root } from "../../types/request.js";
import { object, textAs } from "../engine.js";
import Header from "./Header.js";
import Request from "./Request.js";

export default object<Root>({
  version: textAs(),
  header: () => Header,
  request: () => Request,
});
