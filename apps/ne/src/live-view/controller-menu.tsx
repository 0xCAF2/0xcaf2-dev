import { Signal, useSignal } from "@preact/signals";
import type { VNode } from "./v-node";
import { useEffect } from "preact/hooks";

export function ControllerMenu(props: { code: Signal<string>; result: Signal<VNode | null> }) {
  const { code, result } = props;
  const buttonStyle = { width: "64px", height: "64px" };

  const isRunning = useSignal(false);
  const controller = useSignal(new WorkerController(isRunning, result));
  useEffect(() => {
    if (code.value && isRunning.value) {
      controller.value.run(code.value);
    }
  }, [code.value]);

  return (
    <div style={{ display: "flex" }}>
      <button
        style={buttonStyle}
        disabled={isRunning.value}
        onClick={() => {
          controller.value.run(code.value);
          isRunning.value = true;
        }}
      >
        Run
      </button>
      <button
        style={{ ...buttonStyle, marginLeft: "16px" }}
        disabled={!isRunning.value}
        onClick={() => {
          controller.value.stop();
          isRunning.value = false;
        }}
      >
        Stop
      </button>
    </div>
  );
}

export class WorkerController {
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
      this.result.value = null;
    }
    const worker = new Worker("/index.js");
    this.worker = worker;
    worker.onmessage = (event) => {
      console.log(event.data.result);
      this.result.value = event.data.result;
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
