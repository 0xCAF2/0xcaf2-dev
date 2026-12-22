import { Keyword as k } from "calcium-js";
import { generator as g, generatorState as state, varN } from "./generator";

g.forBlock["controls_forEach"] = (block) => {
  const iterable = JSON.parse(g.valueToCode(block, "LIST", 0) || varN);
  const varId = block.getFieldValue("VAR");
  const varName = g.getVariableName(varId);
  let code = JSON.stringify([state.indent, [], k.Action.ForOf, varName, iterable]) + ",";

  state.indent++;
  code += g.statementToCode(block, "DO");
  state.indent--;

  return code;
};
