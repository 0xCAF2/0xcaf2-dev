import type { Action, Environment } from "calcium-js";
import type { VNode } from "../live-view/v-node.ts";
import { parentVNodeKey } from "../live-view/v-node.ts";

export class Clear implements Action {
  execute(env: Environment): void {
    const parent = env.customData.get(parentVNodeKey)! as VNode;
    parent.children.splice(0, parent.children.length);
  }
}
