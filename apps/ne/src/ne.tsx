import { runCode } from "./live-view/run-code";

export function Ne() {
  const code = [
    [1, [], "html"],
    [2, [], "tag", "div"],
    [3, [], "tag", "p"],
    [4, [], "st", "Hello, World."],
    [3, [], "=", ["var", "x"], ["num", "42"]],
    [3, [], "tag", "p"],
    [4, [], "st", ["var", "x"]],
    [1, [], "end"],
  ];
  const result = runCode(JSON.stringify(code));
  console.log(result);
  return <p>Hello, Ne!</p>
}
