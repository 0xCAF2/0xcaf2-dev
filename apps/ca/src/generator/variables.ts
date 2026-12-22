import { generator as g, generatorState as state, num0Literal } from "./generator";
import { Keyword as k } from "calcium-js";

g.forBlock["variables_set"] = (block) => {
  const varId = block.getFieldValue("VAR");
  const varName = g.getVariableName(varId);
  const value = JSON.parse(g.valueToCode(block, "VALUE", 0) || num0Literal);
  return (
    JSON.stringify([state.indent, [], k.Action.Assign, [k.Reference.Variable, varName], value]) +
    ","
  );
};

g.forBlock["variables_get"] = (block) => {
  const varId = block.getFieldValue("VAR");
  const varName = g.getVariableName(varId);
  return [JSON.stringify([k.Reference.Variable, varName]), 0];
};
