import { Keyword as k } from "calcium-js";
import { generator as g, generatorState as state, varN } from "./generator";

g.forBlock["controls_whileUntil"] = (block) => {
  let condition = JSON.parse(g.valueToCode(block, "BOOL", 0) || varN);
  const mode = block.getFieldValue("MODE");
  if (mode === "UNTIL") {
    condition = [k.UnaryOperator.Not, condition];
  }
  let code = JSON.stringify([state.indent, [], k.Action.While, condition]) + ",";

  state.indent++;
  code += g.statementToCode(block, "DO");
  state.indent--;

  return code;
};
