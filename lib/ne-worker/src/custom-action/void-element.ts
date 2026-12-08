import type { Action, Environment } from "calcium-js";
import { VNode } from "../v-node.ts";

export class VoidElement implements Action {
  public readonly tagName: string;

  constructor(tagName: string) {
    this.tagName = tagName;
  }

  execute(env: Environment): void {
    if (!["br", "img", "input", "hr", "meta", "link"].includes(this.tagName)) {
      console.error(`Tag <${this.tagName}> is not a void element.`);
      return;
    }
    const parent = env.customData.get("parent") as VNode;
    parent.children.push(new VNode({ tagName: this.tagName }));
  }
}
