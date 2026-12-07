import { h, type ComponentChildren } from "preact";
import type { VDom } from "./v-dom";

export function renderVDom(vdom: VDom): ComponentChildren {
  return vdom.tagName ? h(vdom.tagName, null, ...vdom.children.map(renderVDom)) : vdom.content;
}
