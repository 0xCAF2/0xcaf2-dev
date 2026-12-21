import { runCode } from "@repo/ne";

onmessage = (event) => {
  const code = event.data.code;

  runCode(code); // may include an infinite loop

  postMessage({ result: true });
};
