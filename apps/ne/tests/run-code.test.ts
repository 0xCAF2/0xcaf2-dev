import { expect, test } from "vite-plus/test";
import { runCode } from "../src/live-view/run-code";

test("runCode returns a VDom", () => {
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
  expect(result).toBeDefined();
});
