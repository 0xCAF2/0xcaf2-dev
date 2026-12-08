import { Runtime, Index } from "calcium-js";
import { RootElement } from "./custom-action/root-element.ts";
import { RegularElement } from "./custom-action/regular-element.ts";
import { StaticText } from "./custom-action/static-text.ts";
import { VNode } from "./v-node.ts";
import { Attribute } from "./custom-action/attribute.ts";
import { Style } from "./custom-action/style.ts";
import { VoidElement } from "./custom-action/void-element.ts";

export function runCode(code: string): VNode {
  const runtime = new Runtime(code);
  runtime.defineAction("html", () => {
    return new RootElement();
  });
  runtime.defineAction("<>", (stmt) => {
    const tagName = stmt[Index.Statement.FirstArg];
    return new RegularElement(tagName);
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
  runtime.defineAction(":", (stmt, exprParser) => {
    const name = exprParser.readExpr(stmt[Index.Statement.FirstArg]);
    const value = exprParser.readExpr(stmt[Index.Statement.FirstArg + 1]);
    return new Style(name, value);
  });
  runtime.defineAction("/>", (stmt) => {
    const tagName = stmt[Index.Statement.FirstArg];
    return new VoidElement(tagName);
  });
  runtime.run(); // may include an infinite loop
  return runtime.env.customData.get("parent") as VNode;
}
