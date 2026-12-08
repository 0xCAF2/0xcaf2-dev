import { renderVNode } from "./live-view/render-vnode";
import { useSignal } from "@preact/signals";
import type { VNode } from "./live-view/v-node";
import { TextEditor } from "./editor/text-editor";
import { ControllerMenu } from "./live-view/controller-menu";

export function Ne() {
  const result = useSignal<VNode | null>(null);
  const code = useSignal("");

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
