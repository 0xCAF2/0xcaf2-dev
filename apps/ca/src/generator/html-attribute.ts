import { generator as g, generatorState as state } from "./generator";
import { webAction } from "@repo/ne";

g.forBlock["html_attribute"] = (block) => {
  const attribute = block.getFieldValue("ATTR") || "data-val";
  const value = JSON.parse(g.valueToCode(block, "VALUE", 0) || `""`);
  return JSON.stringify([state.indent, [], webAction.Attribute, attribute, value]) + ",";
};
