import type { Root } from "../../types/response.js";
import { object } from "../engine.js";
import Header from "./Header.js";
import Result from "./Result.js";

export default object<Root>({
  header: () => Header,
  result: () => Result,
});
