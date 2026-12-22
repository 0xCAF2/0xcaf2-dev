import { generator as g, generatorState as state } from "./generator";
import { webAction } from "@repo/ne";

g.forBlock["css_declaration"] = (block) => {
  const attribute = block.getFieldValue("PROPERTY") || "background-color";
  const value = JSON.parse(g.valueToCode(block, "VALUE", 0) || `""`);
  return JSON.stringify([state.indent, [], webAction.CssDeclaration, attribute, value]) + ",";
};
