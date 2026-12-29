import "./style.css";
import * as Ca from "calcium-js";

const jsonInput = document.getElementById("json-input")! as HTMLInputElement;
jsonInput.value = document
  .getElementById("sample-fib")
  .textContent.replace(
    `[1, [], "expr", ["call", ["prop", ["var", "console"], "log"], [["call", ["var", "fib"], [["num", "10"]]]]]],`,
    `[1, [], "print", ["call", ["var", "fib"], [["num", "10"]]]],`,
  );

document.getElementById("run-button").addEventListener("click", function () {
  const output = document.getElementById("output");
  output.textContent = "";
  const input = jsonInput.value;
  try {
    const worker = new Worker("worker.js");
    worker.onmessage = (e) => {
      const message = e.data.print;
      output.textContent += message;
    };
    worker.postMessage({ code: input });
  } catch (e) {
    output.textContent = "Error: " + e.message;
  }
});
