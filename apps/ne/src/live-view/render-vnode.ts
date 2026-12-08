import { h, type ComponentChildren } from "preact";
import type { VNode } from "./v-node";

export function renderVNode(vnode: VNode): ComponentChildren {
  return vnode.tagName
    ? h(
        vnode.tagName,
        {
          ...vnode.attributes,
          style: { ...vnode.styles },
        },
        ...vnode.children.map(renderVNode),
      )
    : vnode.content;
}
