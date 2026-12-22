import * as Blockly from "blockly";

Blockly.common.defineBlocksWithJsonArray([
  {
    type: "html_tag",
    message0: "%1 %2 %3",
    args0: [
      {
        type: "field_input",
        name: "TAG",
        text: "div",
      },
      {
        type: "input_end_row",
      },
      {
        type: "input_statement",
        name: "CHILDREN",
      },
    ],
    previousStatement: null,
    nextStatement: null,
    colour: 225,
  },
]);
