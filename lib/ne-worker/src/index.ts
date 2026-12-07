import { runCode } from "./run-code.ts";

onmessage = (event) => {
  const code = event.data.code;

  postMessage({ result: { content: "Started." } });

  const result = runCode(JSON.stringify(code)); // may include an infinite loop

  postMessage({ result });
};
