import type { Action, Environment } from "calcium-js";
import type { VNode } from "../live-view/v-node";

export class Remove implements Action {
  execute(env: Environment): void {
    const parent = env.customData.get("parent")! as VNode;
    parent.willBeRemoved = true;
  }
}
