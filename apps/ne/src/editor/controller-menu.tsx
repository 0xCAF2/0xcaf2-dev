import { Signal, useSignal, useSignalEffect } from "@preact/signals";
import { useMemo } from "preact/hooks";
import { runCode } from "../live-view/run-code";
import type { VNode } from "../live-view/v-node";
import { sampleTodoApp } from "./initial-code";

export function ControllerMenu(props: { code: Signal<string>; result: Signal<VNode | null> }) {
  const { code, result } = props;

  const isRunning = useSignal(false);
  const controller = useMemo(() => new WorkerController(isRunning, result), [isRunning, result]);
  useSignalEffect(() => {
    const _ = code.value;
    if (isRunning.peek() && _) {
      controller.stop();
    }
  });

  return (
    <div style={{ display: "flex", gap: "36px", alignItems: "center" }}>
      <button
        style={{ width: "64px", height: "64px" }}
        disabled={isRunning.value}
        onClick={() => {
          controller.run(code.value);
          isRunning.value = true;
        }}
      >
        ▶ Run
      </button>
      <button
        onClick={() => {
          code.value = sampleTodoApp;
        }}
      >
        Sample Todo App
      </button>
    </div>
  );
}

class WorkerController {
  private worker: Worker | null = null;
  private isRunning: Signal<boolean>;
  private result: Signal<VNode | null>;

  constructor(isRunning: Signal<boolean>, result: Signal<VNode | null>) {
    this.isRunning = isRunning;
    this.result = result;
  }

  run(code: string) {
    if (this.worker) {
      this.worker.terminate();
    }
    const worker = new Worker("/ne/worker.js");
    this.worker = worker;
    worker.onmessage = () => {
      const result = runCode(code);
      this.result.value = result;
    };

    worker.onerror = (error) => {
      console.error("Worker error:", error.lineno, error.message);
    };

    onerror = (error) => {
      console.error("Error:", error);
    };

    this.isRunning.value = true;
    this.worker.postMessage({ code });
  }

  stop() {
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
    }
    this.isRunning.value = false;
  }
}
