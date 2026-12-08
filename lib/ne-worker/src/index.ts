import { runCode } from "./run-code.ts";

onmessage = (event) => {
  const code = event.data.code;

  const result = runCode(code); // may include an infinite loop

  postMessage({ result });
};
