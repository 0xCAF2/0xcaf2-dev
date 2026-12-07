import { Index, Runtime } from "calcium-js";
import { Tag } from "./custom-action/tag";
import { Html } from "./custom-action/html";

onmessage = (event) => {
  const code = event.data.code;

  const runtime = new Runtime(code);
  runtime.defineAction("html", () => {
    return new Html();
  });
  runtime.defineAction("tag", (stmt) => {
    const tagName = stmt[Index.Statement.FirstArg];
    return new Tag(tagName);
  });
  runtime.run(); // may include an infinite loop
  postMessage({ result: runtime.env.customData.get("tags")[0] });
};
