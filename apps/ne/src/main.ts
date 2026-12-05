import { runCalcium } from "./run-calcium";

runCalcium(
  `
[
  [1, [], "function", "fib", ["n"]],
    [2, [], "ifs"],
      [3, [], "if", ["===", ["var", "n"], ["num", "0"]]],
        [4, [], "return", ["num", "0"]],
      [3, [], "else if", ["===", ["var", "n"], ["num", "1"]]],
        [4, [], "return", ["num", "1"]],
      [3, [], "else"],
        [4, [], "return", ["+", ["call", ["var", "fib"], [["-", ["var", "n"], ["num", "1"]]]], ["call", ["var", "fib"], [["-", ["var", "n"], ["num", "2"]]]]]],
  [1, [], "expr", ["call", ["prop", ["var", "console"], "log"], [["call", ["var", "fib"], [["num", "10"]]]]]],
  [1, [], "end"]
]
  `,
);
