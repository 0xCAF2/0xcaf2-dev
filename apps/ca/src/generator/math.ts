import { generator as g, num0Literal, num1Literal, num2Literal, varN } from "./generator";
import { Keyword as k } from "calcium-js";

g.forBlock["math_number"] = (block) => {
  const value = block.getFieldValue("NUM") || "0";
  const code = [k.Expression.NumberLiteral, value.toString()];
  return [JSON.stringify(code), 0];
};

const operatorMap: Record<string, string> = {
  ADD: "+",
  MINUS: "-",
  MULTIPLY: "*",
  DIVIDE: "/",
  POWER: "**",
};

g.forBlock["math_arithmetic"] = (block) => {
  const operator = block.getFieldValue("OP") || "ADD";
  const mappedOperator = operatorMap[operator]!;

  const argument0 = JSON.parse(g.valueToCode(block, "A", 0) || num0Literal);
  const argument1 = JSON.parse(g.valueToCode(block, "B", 0) || num1Literal);
  return [JSON.stringify([mappedOperator, argument0, argument1]), 0];
};

g.forBlock["math_modulo"] = (block) => {
  const argument0 = JSON.parse(g.valueToCode(block, "DIVIDEND", 0) || varN);
  const argument1 = JSON.parse(g.valueToCode(block, "DIVISOR", 0) || num2Literal);
  return [JSON.stringify(["%", argument0, argument1]), 0];
};
