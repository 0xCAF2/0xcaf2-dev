import * as Blockly from "blockly";

Blockly.common.defineBlocksWithJsonArray([
  {
    type: "string",
    message0: '" %1 "',
    args0: [
      {
        type: "field_input",
        name: "VALUE",
        text: "Hello!",
      },
    ],
    output: "String",
    colour: 160,
  },
]);
