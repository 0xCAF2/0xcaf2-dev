import * as Blockly from "blockly";
import DarkTheme from "@blockly/theme-dark";
import { toolbox } from "./toolbox";
import * as Ja from "blockly/msg/ja";
import "./blocks/string";
import "./blocks/txt";
import "./blocks/lists";

// @ts-ignore
Blockly.setLocale(Ja);
Blockly.Msg["VARIABLES_DEFAULT_NAME"] = "アイテム";

const table = document.createElement("table");
table.style.width = "100%";
table.style.height = "100%";

const tbody = document.createElement("tbody");

const tr = document.createElement("tr");
tr.style.height = "100%";

const blocklyArea = document.createElement("td");
blocklyArea.style.height = "100%";

const blocklyDiv = document.createElement("div");
blocklyDiv.style.position = "absolute";

blocklyArea.appendChild(blocklyDiv);
tr.appendChild(blocklyArea);
tbody.appendChild(tr);
table.appendChild(tbody);
document.getElementById("app").appendChild(table);

const workspace = Blockly.inject(blocklyDiv, {
  oneBasedIndex: false,
  renderer: "zelos",
  theme: DarkTheme,
  toolbox,
  sounds: false,
  zoom: {
    startScale: 0.8,
  },
});

const onresize = function () {
  let element: HTMLElement = blocklyArea;
  let x = 0;
  let y = 0;
  while (true) {
    x += element.offsetLeft;
    y += element.offsetTop;
    const parent = element.offsetParent;
    if (!parent) break;
    element = parent as HTMLElement;
  }
  blocklyDiv.style.left = x + "px";
  blocklyDiv.style.top = y + "px";
  blocklyDiv.style.width = blocklyArea.offsetWidth + "px";
  blocklyDiv.style.height = blocklyArea.offsetHeight + "px";
  Blockly.svgResize(workspace);
};
window.addEventListener("resize", onresize, false);
onresize();

workspace.registerButtonCallback("createVariableButtonPressed", () => {
  Blockly.Variables.createVariableButtonHandler(workspace);
});
