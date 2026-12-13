import { runCode } from "../live-view/run-code.ts";

onmessage = (event) => {
  const code = event.data.code;

  runCode(code); // may include an infinite loop

  postMessage({ result: true });
};
