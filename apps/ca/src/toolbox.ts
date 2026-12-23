import * as Blockly from "blockly/core";

export const toolbox: Blockly.utils.toolbox.ToolboxDefinition = {
  kind: "categoryToolbox",
  contents: [
    {
      kind: "category",
      name: "データ",
      contents: [
        {
          kind: "block",
          type: "string",
        },
        {
          kind: "block",
          type: "math_number",
        },
        {
          kind: "block",
          type: "math_arithmetic",
          inputs: {
            A: {
              shadow: {
                type: "variables_get",
              },
            },
            B: {
              shadow: {
                type: "math_number",
                fields: {
                  NUM: 1,
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "math_modulo",
          inputs: {
            DIVIDEND: {
              shadow: {
                type: "variables_get",
              },
            },
            DIVISOR: {
              shadow: {
                type: "math_number",
                fields: {
                  NUM: 2,
                },
              },
            },
          },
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
          kind: "button",
          text: "変数を用意する",
          callbackkey: "createVariableButtonPressed",
        },
        {
          kind: "block",
          type: "lists_create_empty",
        },

        {
          kind: "block",
          type: "lists_create_with",
          inputs: {
            ADD0: {
              shadow: {
                type: "math_number",
              },
            },
            ADD1: {
              shadow: {
                type: "math_number",
                fields: {
                  NUM: 1,
                },
              },
            },
            ADD2: {
              shadow: {
                type: "math_number",
                fields: {
                  NUM: 2,
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "lists_length",
          inputs: {
            VALUE: {
              shadow: {
                type: "variables_get",
              },
            },
          },
        },
        {
          kind: "block",
          type: "lists_subscript",
          inputs: {
            LIST: {
              shadow: {
                type: "variables_get",
              },
            },
            INDEX: {
              shadow: {
                type: "math_number",
                fields: {
                  NUM: 0,
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "lists_set",
          inputs: {
            LIST: {
              shadow: {
                type: "lists_subscript",
                inputs: {
                  LIST: {
                    shadow: {
                      type: "variables_get",
                    },
                  },
                  INDEX: {
                    shadow: {
                      type: "math_number",
                      fields: {
                        NUM: 0,
                      },
                    },
                  },
                },
              },
            },
            TO: {
              shadow: {
                type: "math_number",
                fields: {
                  NUM: 0,
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "objects_create_empty",
        },
      ],
    },
    {
      kind: "category",
      name: "場合分け",
      contents: [
        {
          kind: "block",
          type: "controls_if",
          inputs: {
            IF0: {
              shadow: {
                type: "logic_compare",
                inputs: {
                  A: {
                    shadow: {
                      type: "variables_get",
                    },
                  },
                  B: {
                    shadow: {
                      type: "math_number",
                      fields: {
                        NUM: 0,
                      },
                    },
                  },
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "logic_compare",
          inputs: {
            A: {
              shadow: {
                type: "variables_get",
              },
            },
            B: {
              shadow: {
                type: "math_number",
                fields: {
                  NUM: 0,
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "logic_operation",
        },
        {
          kind: "block",
          type: "logic_negate",
          inputs: {
            BOOL: {
              shadow: {
                type: "variables_get",
              },
            },
          },
        },
      ],
    },
    {
      kind: "category",
      name: "くり返し",
      contents: [
        {
          kind: "block",
          type: "controls_forEach",
          inputs: {
            LIST: {
              shadow: {
                type: "variables_get",
              },
            },
          },
        },
        {
          kind: "block",
          type: "controls_whileUntil",
          inputs: {
            BOOL: {
              shadow: {
                type: "logic_compare",
                fields: {
                  OP: "LT",
                },
                inputs: {
                  A: {
                    shadow: {
                      type: "variables_get",
                    },
                  },
                  B: {
                    shadow: {
                      type: "math_number",
                      fields: {
                        NUM: 0,
                      },
                    },
                  },
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "controls_flow_statements",
        },
      ],
    },
    {
      kind: "category",
      name: "Web",
      contents: [
        {
          kind: "block",
          type: "html_tag",
        },
        {
          kind: "block",
          type: "html_attribute",
          inputs: {
            VALUE: {
              shadow: {
                type: "string",
                fields: {
                  VALUE: "",
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "css_declaration",
          inputs: {
            VALUE: {
              shadow: {
                type: "text_content",
                fields: {
                  TEXT: "skyblue",
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "html_text_content",
          inputs: {
            CONTENT: {
              shadow: {
                type: "text_content",
                fields: {
                  TEXT: "Hello, World.",
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "html_dynamic_text_content",
          inputs: {
            CONTENT: {
              shadow: {
                type: "variables_get",
              },
            },
          },
        },
      ],
    },
  ],
};
