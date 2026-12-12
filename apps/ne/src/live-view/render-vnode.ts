import { h, type ComponentChildren } from "preact";
import type { VNode } from "../worker/v-node";
import { eventSignal } from "./event-signal";

export function renderVNode(vnode: VNode): ComponentChildren {
  if (vnode.willBeCleared) {
    return null;
  }
  return vnode.tagName
    ? h(
        vnode.tagName,
        {
          ...Object.fromEntries(Object.entries(vnode.attributes).map(([k, v]) => [k, v()])),
          style: Object.fromEntries(Object.entries(vnode.styles).map(([k, v]) => [k, v()])),
          ...Object.fromEntries(
            Object.entries(vnode.eventListeners).map(([k, v]) => [
              k,
              () => {
                eventSignal.value = (eventSignal.value + 1) % 10000;
                v();
              },
            ]),
          ),
        },
        ["br", "hr", "img", "input", "meta", "link"].includes(vnode.tagName)
          ? null
          : vnode.children.map(renderVNode),
      )
    : typeof vnode.content === "function"
      ? vnode.content()
      : vnode.content;
}
