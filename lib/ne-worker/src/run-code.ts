import { Runtime, Index } from "calcium-js";
import { Html } from "./custom-action/html.ts";
import { Tag } from "./custom-action/tag.ts";
import { StaticText } from "./custom-action/static-text.ts";
import { VNode } from "./v-node.ts";
import { Attribute } from "./custom-action/attribute.ts";
import { Style } from "./custom-action/style.ts";

export function runCode(code: string): VNode {
  const runtime = new Runtime(code);
  runtime.defineAction("html", () => {
    return new Html();
  });
  runtime.defineAction("tag", (stmt) => {
    const tagName = stmt[Index.Statement.FirstArg];
    return new Tag(tagName);
  });
  runtime.defineAction("t", (stmt, exprParser) => {
    const text = exprParser.readExpr(stmt[Index.Statement.FirstArg]);
    return new StaticText(text);
  });
  runtime.defineAction("at", (stmt, exprParser) => {
    const name = exprParser.readExpr(stmt[Index.Statement.FirstArg]);
    const value = exprParser.readExpr(stmt[Index.Statement.FirstArg + 1]);
    return new Attribute(name, value);
  });
  runtime.defineAction("s", (stmt, exprParser) => {
    const name = exprParser.readExpr(stmt[Index.Statement.FirstArg]);
    const value = exprParser.readExpr(stmt[Index.Statement.FirstArg + 1]);
    return new Style(name, value);
  });
  runtime.run(); // may include an infinite loop
  return runtime.env.customData.get("parent") as VNode;
}
