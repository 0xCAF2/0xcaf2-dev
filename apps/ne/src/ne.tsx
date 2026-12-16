import { renderVNode } from "./live-view/render-vnode";
import { useSignal, useSignalEffect } from "@preact/signals";
import { VNode } from "./live-view/v-node";
import { TextEditor } from "./editor/text-editor";
import { ControllerMenu } from "./editor/controller-menu";
import { eventSignal } from "./live-view/event-signal";
import { render } from "preact";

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

  useSignalEffect(() => {
    const viewer = document.getElementById("ne-viewer")!;
    viewer.attachShadow({ mode: "open" });
  });

  useSignalEffect(() => {
    const vnode = result.value ?? new VNode({ tagName: "div", content: "" });
    const viewer = document.getElementById("ne-viewer")!;
    const shadowRoot = viewer.shadowRoot;
    if (!shadowRoot) return;
    render(renderVNode(vnode, shadowRoot), shadowRoot);
  });

  return (
    <div>
      <div id="ne-viewer"></div>
      <ControllerMenu code={code} result={result} />
      <TextEditor code={code} />
    </div>
  );
}
