import { Runtime, Index } from "calcium-js";
import { RootElement } from "../custom-action/root-element.ts";
import { NodeElement } from "../custom-action/node-element.ts";
import { StaticText } from "../custom-action/static-text.ts";
import { parentVNodeKey, VNode } from "./v-node.ts";
import { Attribute } from "../custom-action/attribute.ts";
import { CssDeclaration } from "../custom-action/css-declaration.ts";
import { On } from "../custom-action/on.ts";
import { DynamicText } from "../custom-action/dynamic-text.ts";
import { Value } from "../custom-action/value.ts";
import { Remove } from "../custom-action/remove.ts";
import { Clear } from "../custom-action/clear.ts";
import { CssSelector } from "../custom-action/css-selector.ts";

export const webAction = {
  Root: "html",
  Tag: "<>",
  Text: "txt",
  DynamicText: "dtxt",
  Attribute: "at",
  CssSelector: "{}",
  CssDeclaration: ":",
  EventHandler: "on",
  GetValue: "value",
  Remove: "remove",
  Clear: "clear",
};

export function runCode(code: string): VNode {
  const runtime = new Runtime(code);
  runtime.defineAction("html", () => {
    return new RootElement();
  });
  runtime.defineAction("<>", (stmt) => {
    const tagName = stmt[Index.Statement.FirstArg];
    return new NodeElement(tagName);
  });
  runtime.defineAction("txt", (stmt, exprParser) => {
    const text = exprParser.readExpr(stmt[Index.Statement.FirstArg]);
    return new StaticText(text);
  });
  runtime.defineAction("dtxt", (stmt, exprParser) => {
    const text = exprParser.readExpr(stmt[Index.Statement.FirstArg]);
    return new DynamicText(text);
  });
  runtime.defineAction("at", (stmt, exprParser) => {
    const name = stmt[Index.Statement.FirstArg] as string;
    const value = exprParser.readExpr(stmt[Index.Statement.FirstArg + 1]);
    return new Attribute(name, value);
  });
  runtime.defineAction("{}", (stmt) => {
    const selector = stmt[Index.Statement.FirstArg] as string;
    return new CssSelector(selector);
  });
  runtime.defineAction(":", (stmt, exprParser) => {
    const name = stmt[Index.Statement.FirstArg] as string;
    const value = exprParser.readExpr(stmt[Index.Statement.FirstArg + 1]);
    return new CssDeclaration(name, value);
  });
  runtime.defineAction("on", (stmt, exprParser) => {
    const eventName = exprParser.readExpr(stmt[Index.Statement.FirstArg]) as string;
    const listener = exprParser.readRef(stmt[Index.Statement.FirstArg + 1]);
    const staticEventValue = exprParser.readExpr(stmt[Index.Statement.FirstArg + 2]);
    const dynamicEventValue = exprParser.readExpr(stmt[Index.Statement.FirstArg + 3]);
    return new On(eventName, listener, staticEventValue, dynamicEventValue);
  });
  runtime.defineAction("value", (stmt, exprParser) => {
    const ref = exprParser.readRef(stmt[Index.Statement.FirstArg]);
    const id = exprParser.readExpr(stmt[Index.Statement.FirstArg + 1]) as string;
    return new Value(ref, id);
  });
  runtime.defineAction("remove", () => {
    return new Remove();
  });
  runtime.defineAction("clear", () => {
    return new Clear();
  });
  runtime.env.context.register("code", JSON.parse(code));
  runtime.run(); // may include an infinite loop
  return runtime.env.customData.get(parentVNodeKey) as VNode;
}
