import { generator as g, num0Literal, generatorState as state, varN } from "./generator";
import { Keyword as k } from "calcium-js";

g.forBlock["lists_subscript"] = (block) => {
  const list = JSON.parse(g.valueToCode(block, "LIST", 0) || varN);
  const index = JSON.parse(g.valueToCode(block, "INDEX", 0) || num0Literal);
  return [JSON.stringify([k.Reference.Subscript, list, index]), 0];
};

g.forBlock["lists_set"] = (block) => {
  const list = JSON.parse(g.valueToCode(block, "LIST", 0) || varN);
  const value = JSON.parse(g.valueToCode(block, "TO", 0) || num0Literal);
  return JSON.stringify([state.indent, [], k.Action.Assign, list, value]) + ",";
};

g.forBlock["lists_create_empty"] = () => {
  return [JSON.stringify([k.Expression.ArrayLiteral, []]), 0];
};

g.forBlock["lists_create_with"] = (block) => {
  const items = [];
  for (let i = 0; i < (block as any).itemCount_; i++) {
    items.push(JSON.parse(g.valueToCode(block, "ADD" + i, 0) || num0Literal));
  }
  return [JSON.stringify([k.Expression.ArrayLiteral, items]), 0];
};

g.forBlock["lists_length"] = (block) => {
  const list = JSON.parse(g.valueToCode(block, "VALUE", 0) || varN);
  return [JSON.stringify([k.Reference.Property, list, "length"]), 0];
};
