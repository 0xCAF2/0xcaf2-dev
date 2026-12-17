import { h, type ComponentChildren } from "preact";
import type { VNode } from "./v-node";
import { eventSignal } from "./event-signal";

export function renderVNode(vnode: VNode, shadowRoot?: ShadowRoot): ComponentChildren {
  if (vnode.willBeRemoved) {
    return null;
  }
  if (vnode.tagName === "style") {
    if (shadowRoot && shadowRoot.adoptedStyleSheets.length === 0) {
      const sheet = new CSSStyleSheet();
      sheet.replaceSync(vnode.styles.getRules(0));
      shadowRoot.adoptedStyleSheets = [sheet];
    }
    return null;
  }
  return vnode.tagName
    ? h(
        vnode.tagName,
        {
          ...Object.fromEntries(Object.entries(vnode.attributes).map(([k, v]) => [k, v()])),
          ...vnode.styles.inlines,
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
        ["br", "hr", "img", "input", "meta", "link", "style"].includes(vnode.tagName)
          ? null
          : vnode.children.map((n) => renderVNode(n, shadowRoot)),
      )
    : typeof vnode.content === "function"
      ? vnode.content()
      : vnode.content;
}
