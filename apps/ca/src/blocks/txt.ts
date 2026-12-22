import * as Blockly from "blockly";

Blockly.common.defineBlocksWithJsonArray([
  {
    type: "txt",
    message0: "書く %1",
    args0: [
      {
        type: "input_value",
        name: "CONTENT",
      },
    ],
    previousStatement: null,
    nextStatement: null,
    colour: 160,
  },
  {
    type: "dtxt",
    message0: "後で書く %1",
    args0: [
      {
        type: "input_value",
        name: "CONTENT",
      },
    ],
    previousStatement: null,
    nextStatement: null,
    colour: 0,
  },
  {
    type: "txt_content",
    message0: "%1",
    args0: [
      {
        type: "field_input",
        name: "TEXT",
        text: "Hello, World.",
      },
    ],
    output: "String",
    colour: 160,
  },
]);
