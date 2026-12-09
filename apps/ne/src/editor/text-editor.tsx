import type { Signal } from "@preact/signals";

export function TextEditor(props: { code: Signal<string> }) {
  const { code } = props;
  const sampleCode = `[
    [1, [], "html"],
    [2, [], "=", ["var", "popupData"], ["array", ["Hello, World."]]],
[2, [], "<>", "div"],
[3, [], ":", "position", "sticky"],
[3, [], ":", "top", "8px"],
[3, [], "<>", "button"],
[4, [], "t", "<>"],
[4, [], "at", "popovertarget", "menu"],
    [2, [], "<>", "div"],
    [3, [], ":", "min-height", "160px"],
[3, [], "at", "contenteditable", true],
    [3, [], "<>", "button"],
    [4, [], "=", ["var", "message"], ["array", ["Click me."]]],
    [4, [], "function", "test", []],
    [5, [], "=", ["sub", ["var", "message"], ["num", "0"]], "Hello, World."],
    [4, [], "on", "click", ["var", "test"], ""],
    [4, [], "dt", ["sub", ["var", "message"], ["num", "0"]]],
    [4, [], "<>", "br"],
    [4, [], "<>", "br"],
    [4, [], "<>", "br"],
    [4, [], "<>", "br"],
    [4, [], "<>", "a"],
    [5, [], "at", "href", "https://github.com/0xCAF2"],
    [5, [], ":", "color", "#00caf2"],
    [5, [], "t", "See you later."],
    [3, [], "<>", "p"],
    [4, [], "dt", ["sub", ["var", "popupData"], ["num", "0"]]],
[3, [], "<>", "div"],
[4, [], "at", "contenteditable", "false"],
[4, [], "at", "id", "menu"],
[4, [], "at", "popover", "manual"],
[4, [], ":", "margin", "8px"],
[4, [], "<>", "input"],
[5, [], "at", "id", "popup-input"],
[5, [], "at", "value", ["sub", ["var", "popupData"], ["num", "0"]]],
[5, [], "function", "updatePopupData", ["_"]],
[6, [], "value", ["var", "v"], "popup-input"],
[6, [], "=", ["sub", ["var", "popupData"], ["num", "0"]], ["var", "v"]],
[5, [], "on", "input", ["var", "updatePopupData"], ""],

    [1, [], "end"]
  ]`;
  const sampleCode2 = `[
    [1, [], "html"],
    [2, [], "for of", "i", ["array", [["num", "1"], ["num", "2"], ["num", "3"]]]],
    [3, [], "<>", "div"],
    [4, [], "<>", "p"],
    [5, [], "t", ["+", "Hello, ", ["var", "i"]]],
    [1, [], "end"]
  ]`;

  return (
    <div>
      <button
        onClick={() => {
          code.value = sampleCode;
        }}
      >
        Load Sample Code 1
      </button>
      <button
        onClick={() => {
          code.value = sampleCode2;
        }}
      >
        Load Sample Code 2
      </button>
      <textarea
        style={{ width: "480px", height: "300px" }}
        value={code.value}
        onInput={(e) => {
          code.value = (e.target as HTMLTextAreaElement).value;
        }}
      />
    </div>
  );
}
