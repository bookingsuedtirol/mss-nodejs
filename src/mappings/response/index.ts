import type { Root as RootPayload } from "../../types/response.js";
import { document } from "../engine.js";
import Root from "./Root.js";

export default document<RootPayload>("root", () => Root);
