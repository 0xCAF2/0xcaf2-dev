import { renderVDom } from "./live-view/render-vdom";
import { useSignal } from "@preact/signals";
import type { VDom } from "./live-view/v-dom";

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
  const code2 = [
    [1, [], "html"],
    [2, [], "while", true],
    [3, [], "tag", "div"],
    [4, [], "tag", "p"],
    [5, [], "st", "Hello, Code2."],
    [1, [], "end"],
  ];

  const result = useSignal<VDom | null>(null);
  let worker: Worker | null = null;

  if (!result.value) {
    console.log("Result is not yet available");
  } else {
    console.log("Result is available:", result.value);
  }

  if (!result.value) {
    worker = new Worker("/index.js");

    worker.onmessage = (event) => {
      console.log(event.data.result);
      result.value = event.data.result;
    };

    worker.onerror = (error) => {
      console.error("Worker error:", error.lineno, error.message);
    };

    onerror = (error) => {
      console.error("Error:", error);
    };

    console.log("Posting code to worker");
    worker.postMessage({ code });

    console.log(result.value);
  }

  if (result.value) {
    return (
      <>
        {renderVDom(result.value)}
        <button
          onClick={() => {
            worker?.terminate();
            worker = new Worker("/index.js");
            result.value = null;
            console.log("Next run: Worker terminated and result reset");
            worker.onmessage = (event) => {
              console.log(event.data.result);
              result.value = event.data.result;
            };
            worker.onerror = (error) => {
              console.error("Worker error:", error.lineno, error.message);
            };
            worker.postMessage({ code: code2 });
          }}
        >
          Run
        </button>
        <button
          onClick={() => {
            worker?.terminate();
            worker = null;
            result.value = null;
            console.log("Worker terminated and result reset");
          }}
        >
          Stop
        </button>
      </>
    );
  }
  return (
    <div>
      <p>Loading...</p>
      <button
        onClick={() => {
          worker?.terminate();
          worker = new Worker("/index.js");
          result.value = null;
          console.log("Next run: Worker terminated and result reset");
          worker.onmessage = (event) => {
            console.log(event.data.result);
            result.value = event.data.result;
          };
          worker.onerror = (error) => {
            console.error("Worker error:", error.lineno, error.message);
          };
          worker.postMessage({ code: code2 });
        }}
      >
        Run
      </button>
      <button
        onClick={() => {
          worker?.terminate();
          worker = null;
          result.value = null;
          console.log("Worker terminated and result reset");
        }}
      >
        Stop
      </button>
    </div>
  );
}
