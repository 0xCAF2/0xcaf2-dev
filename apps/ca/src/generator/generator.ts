import * as Blockly from "blockly";
import { Keyword as k } from "calcium-js";
import { webAction } from "@repo/ne";

export const generator = new Blockly.CodeGenerator("calcium-js");

generator.init = function (workspace) {
  this.nameDB_ = new Blockly.Names(this.RESERVED_WORDS_);
  this.nameDB_.reset();
  this.nameDB_.setVariableMap(workspace.getVariableMap());
};

generator.scrub_ = function (_block, code, _opt_thisOnly) {
  const nextBlock = _block.nextConnection && _block.nextConnection.targetBlock();
  const nextCode = _opt_thisOnly ? "" : this.blockToCode(nextBlock);
  if (!code.toString().endsWith(",") && _block.getParent() === null) {
    code = code + ",";
  }
  if (nextBlock) {
    return code + nextCode;
  }
  return code;
};

generator.finish = function (code) {
  const start = JSON.stringify([1, [], webAction.Root]);
  const end = JSON.stringify([1, [], k.Action.End]);
  return `[${start},${code}${end}]`;
};

export const generatorState: {
  indent: number;
} = {
  indent: 2, // all actions are wrapped in a html block
};

export const num0Literal = JSON.stringify([k.Expression.NumberLiteral, "0"]);
export const num1Literal = JSON.stringify([k.Expression.NumberLiteral, "1"]);
export const num2Literal = JSON.stringify([k.Expression.NumberLiteral, "2"]);

export const varN = JSON.stringify([k.Reference.Variable, "n"]);
