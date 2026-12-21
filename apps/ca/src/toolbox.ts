import * as Blockly from "blockly/core";
export const toolbox: Blockly.utils.toolbox.ToolboxDefinition = {
  kind: "categoryToolbox",
  contents: [
    {
      kind: "category",
      name: "きほん",
      contents: [
        {
          kind: "block",
          type: "math_number",
        },
        {
          kind: "block",
          type: "variables_set",
          inputs: {
            VALUE: {
              shadow: {
                type: "math_number",
              },
            },
          },
        },
        {
          kind: "block",
          type: "variables_get",
        },
        {
          kind: "block",
          type: "string",
        },
        {
          kind: "button",
          text: "変数を用意する",
          callbackkey: "createVariableButtonPressed",
        },
      ],
    },
    {
      kind: "category",
      name: "場合分け",
      contents: [
        {
          kind: "block",
          type: "math_number",
        },
        {
          kind: "block",
          type: "controls_if",
        },
      ],
    },
    {
      kind: "category",
      name: "くり返し",
      contents: [
        {
          kind: "block",
          type: "math_number",
        },
      ],
    },
    {
      kind: "category",
      name: "Web",
      contents: [
        {
          kind: "block",
          type: "math_number",
        },
      ],
    },
  ],
};
