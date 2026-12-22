import { generator as g, num0Literal, varN } from "./generator";
import { Keyword as k } from "calcium-js";

g.forBlock["logic_boolean"] = (block) => {
  const value = block.getFieldValue("BOOL") === "TRUE";
  return [JSON.stringify(value), 0];
};

const operatorMap: Record<string, string> = {
  EQ: "===",
  NEQ: "!==",
  LT: "<",
  LTE: "<=",
  GT: ">",
  GTE: ">=",

  AND: "&&",
  OR: "||",
};

g.forBlock["logic_compare"] = (block) => {
  const operator = operatorMap[block.getFieldValue("OP")]!;
  const leftValue = JSON.parse(g.valueToCode(block, "A", 0) || varN);
  const rightValue = JSON.parse(g.valueToCode(block, "B", 0) || num0Literal);
  return [JSON.stringify([operator, leftValue, rightValue]), 0];
};

g.forBlock["logic_operation"] = (block) => {
  const operator = operatorMap[block.getFieldValue("OP")]!;
  const leftValue = JSON.parse(g.valueToCode(block, "A", 0) || "false");
  const rightValue = JSON.parse(g.valueToCode(block, "B", 0) || "false");
  return [JSON.stringify([operator, leftValue, rightValue]), 0];
};

g.forBlock["logic_negate"] = (block) => {
  const value = JSON.parse(g.valueToCode(block, "BOOL", 0) || varN);
  return [JSON.stringify([k.UnaryOperator.Not, value]), 0];
};
