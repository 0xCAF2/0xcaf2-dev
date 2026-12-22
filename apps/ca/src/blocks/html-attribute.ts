import * as Blockly from "blockly";

Blockly.common.defineBlocksWithJsonArray([
  {
    type: "html_attribute",
    message0: "%1 = %2",
    args0: [
      {
        type: "field_input",
        name: "ATTR",
        text: "",
      },
      {
        type: "input_value",
        name: "VALUE",
      },
    ],
    previousStatement: null,
    nextStatement: null,
    colour: 225,
  },
]);
