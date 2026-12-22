import * as Blockly from "blockly";

Blockly.common.defineBlocksWithJsonArray([
  {
    type: "css_declaration",
    message0: "%1: %2;",
    args0: [
      {
        type: "field_input",
        name: "PROPERTY",
        text: "color",
      },
      {
        type: "input_value",
        name: "VALUE",
      },
    ],
    previousStatement: null,
    nextStatement: null,
    colour: 195,
  },
]);
