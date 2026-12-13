import { renderVNode } from "./live-view/render-vnode";
import { useSignal, useSignalEffect } from "@preact/signals";
import { VNode } from "./live-view/v-node";
import { TextEditor } from "./editor/text-editor";
import { ControllerMenu } from "./live-view/controller-menu";
import { eventSignal } from "./live-view/event-signal";

export function Ne({ initialCode }: { initialCode: string }) {
  const result = useSignal<VNode | null>(null);
  const code = useSignal(initialCode);

  useSignalEffect(() => {
    const counter = eventSignal.value;
    if (result.peek() === null) return;
    const newRoot = new VNode({ tagName: "div", content: counter.toString() });
    newRoot.children.push(...(result.peek()?.children || []));
    result.value = newRoot;
  });

  return (
    <div>
      {renderVNode(result.value ?? new VNode({ tagName: "div", content: "" }))}
      <ControllerMenu code={code} result={result} />
      <TextEditor code={code} />
    </div>
  );
}
