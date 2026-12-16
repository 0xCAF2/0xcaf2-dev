import type { Action, Environment } from "calcium-js";
import type { VNode } from "../live-view/v-node.ts";
import { parentVNodeKey } from "../live-view/v-node.ts";

export class Remove implements Action {
  execute(env: Environment): void {
    const parent = env.customData.get(parentVNodeKey)! as VNode;
    parent.willBeRemoved = true;
  }
}
