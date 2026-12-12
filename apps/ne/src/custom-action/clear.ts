import type { Action, Environment } from "calcium-js";
import type { VNode } from "../worker/v-node";

export class Clear implements Action {
  execute(env: Environment): void {
    const parent = env.customData.get("parent")! as VNode;
    parent.willBeCleared = true;
  }
}
