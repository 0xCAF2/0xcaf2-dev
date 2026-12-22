import * as Blockly from "blockly";

Blockly.common.defineBlocksWithJsonArray([
  {
    type: "html_text_content",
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
    type: "html_dynamic_text_content",
    message0: "後で書く %1",
    args0: [
      {
        type: "input_value",
        name: "CONTENT",
      },
    ],
    previousStatement: null,
    nextStatement: null,
    colour: 330,
  },
  {
    type: "text_content",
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
