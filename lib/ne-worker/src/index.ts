import { runCode } from "./run-code.ts";
export { runCode };
export { VNode } from "./v-node.ts";

onmessage = (event) => {
  const code = event.data.code;

  runCode(code); // may include an infinite loop

  postMessage({ result: true });
};
