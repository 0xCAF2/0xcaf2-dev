import { generator as g, generatorState as state, varN } from "./generator";
import { webAction } from "@repo/ne";

g.forBlock["html_text_content"] = (block) => {
  const content = JSON.parse(g.valueToCode(block, "CONTENT", 0) || `"Hello, World."`);
  return JSON.stringify([state.indent, [], webAction.Text, content]) + ",";
};

g.forBlock["html_dynamic_text_content"] = (block) => {
  const content = JSON.parse(g.valueToCode(block, "CONTENT", 0) || varN);
  return JSON.stringify([state.indent, [], webAction.DynamicText, content]) + ",";
};

g.forBlock["text_content"] = (block) => {
  const content = block.getFieldValue("TEXT") || "Hello, World.";
  return [`"${content}"`, 0];
};
