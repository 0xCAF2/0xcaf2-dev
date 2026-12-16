import type { Action, Environment, Expression, Reference } from "calcium-js";
import type { VNode } from "../live-view/v-node.ts";
import { parentVNodeKey } from "../live-view/v-node.ts";

export class On implements Action {
  public readonly eventName: string;
  public readonly listener: Reference;
  public readonly staticEventValue: Expression;
  public readonly dynamicEventValue: Expression;

  constructor(
    eventName: string,
    listener: Reference,
    staticEventValue: Expression,
    dynamicEventValue: Expression,
  ) {
    this.eventName = eventName;
    this.listener = listener;
    this.staticEventValue = staticEventValue;
    this.dynamicEventValue = dynamicEventValue;
  }

  execute(env: Environment): void {
    const parent = env.customData.get(parentVNodeKey)! as VNode;
    const staticEventValue = env.evaluate(this.staticEventValue);
    const local = env.context;

    parent.eventListeners["on" + this.eventName] = () => {
      const previousParent = env.customData.get(parentVNodeKey);
      env.customData.set(parentVNodeKey, parent);
      const previousContext = env.context;
      env.context = local;
      const listener = env.evaluate(this.listener) as Function;
      if (typeof listener !== "function") {
        console.error(`Listener is not a function for event: ${this.eventName}`);
        return;
      }
      const dynamicEventValue = env.evaluate(this.dynamicEventValue);
      env.context = previousContext;
      listener(staticEventValue, dynamicEventValue);
      env.customData.set(parentVNodeKey, previousParent);
    };
  }
}
