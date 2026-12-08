import { renderVNode } from "./live-view/render-vnode";
import { useSignal, useSignalEffect } from "@preact/signals";
import { VNode } from "ne-worker";
import { TextEditor } from "./editor/text-editor";
import { ControllerMenu } from "./live-view/controller-menu";
import { eventSignal } from "./live-view/result-signal";

export function Ne() {
  const result = useSignal<VNode | null>(null);
  const code = useSignal("");

  useSignalEffect(() => {
    const counter = eventSignal.value;
    if (result.peek() === null) return;
    const newRoot = new VNode({ tagName: "div", content: counter.toString() });
    newRoot.children.push(...(result.peek()?.children || []));
    result.value = newRoot;
  });

  if (result.value) {
    return (
      <div>
        <ControllerMenu code={code} result={result} />
        <TextEditor code={code} />
        {renderVNode(result.value)}
      </div>
    );
  }
  return (
    <div>
      <ControllerMenu code={code} result={result} />
      <TextEditor code={code} />
      <p>Loading...</p>
    </div>
  );
}
