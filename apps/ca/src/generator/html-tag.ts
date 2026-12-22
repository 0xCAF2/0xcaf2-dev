import { generator as g, generatorState as state } from "./generator";
import { webAction } from "@repo/ne";

g.forBlock["html_tag"] = (block) => {
  const tagName = block.getFieldValue("TAG") || "div";
  let code = JSON.stringify([state.indent, [], webAction.Tag, tagName]) + ",";

  state.indent++;
  code += g.statementToCode(block, "CHILDREN");
  state.indent--;

  return code;
};
