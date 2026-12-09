import type { Signal } from "@preact/signals";

export function TextEditor(props: { code: Signal<string> }) {
  const { code } = props;
  const sampleCode = `[
    [1, [], "html"],
[2, [], "<>", "div"],
[3, [], ":", "position", "sticky"],
[3, [], ":", "top", "8px"],
[3, [], "t", "<>"],
    [2, [], "<>", "div"],
[3, [], "at", "contenteditable", "true"],
    [3, [], "<>", "p"],
    [4, [], "=", ["var", "message"], ["array", ["Click me."]]],
    [4, [], ":", "color", "dodgerblue"],
    [4, [], "function", "test", ["c"]],
    [5, [], ":", "color", "lightpink"],
    [5, [], "=", ["sub", ["var", "message"], ["num", "0"]], "Hello, World."],
    [4, [], "on", "click", ["var", "test"], ""],
    [4, [], "dt", ["sub", ["var", "message"], ["num", "0"]]],
    [4, [], "<>", "br"],
    [4, [], "<>", "br"],
    [4, [], "<>", "br"],
    [4, [], "<>", "br"],
    [4, [], "<>", "a"],
    [5, [], "at", "href", "https://github.com/0xCAF2"],
    [5, [], "t", "See you later."],
    [3, [], "=", ["var", "x"], ["num", "42"]],
    [3, [], "<>", "p"],
    [4, [], "t", ["var", "x"]],
[3, [], "<>", "div"],
[4, [], "at", "contenteditable", "false"],
[4, [], "at", "id", "menu"],
[4, [], "at", "popover", "manual"],
[4, [], "<>", "p"],
[5, [], "t", "Hello, world."],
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
