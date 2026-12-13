import type { Action, Environment, Expression, Reference } from "calcium-js";
import type { VNode } from "../live-view/v-node.ts";

export class On implements Action {
  public readonly eventName: string;
  public readonly listener: Reference;
  public readonly eventValue: Expression;

  constructor(eventName: string, listener: Reference, eventValue: Expression) {
    this.eventName = eventName;
    this.listener = listener;
    this.eventValue = eventValue;
  }

  execute(env: Environment): void {
    const parent = env.customData.get("parent")! as VNode;
    const local = env.context;

    parent.eventListeners["on" + this.eventName] = () => {
      const previousParent = env.customData.get("parent");
      env.customData.set("parent", parent);
      const previousContext = env.context;
      env.context = local;
      const listener = env.evaluate(this.listener) as Function;
      if (typeof listener !== "function") {
        console.error(`Listener is not a function for event: ${this.eventName}`);
        return;
      }
      const eventValue = env.evaluate(this.eventValue);
      env.context = previousContext;
      listener(eventValue);
      env.customData.set("parent", previousParent);
    };
  }
}
