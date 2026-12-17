import type { Action, Environment, Expression } from "calcium-js";
import type { VNode } from "../live-view/v-node.ts";
import { parentVNodeKey } from "../live-view/v-node.ts";

export class Attribute implements Action {
  public readonly name: string;
  public readonly value: Expression;

  constructor(name: string, value: Expression) {
    this.name = name;
    this.value = value;
  }

  execute(env: Environment) {
    if (this.name.toLowerCase().startsWith("on")) {
      console.error(`Event attributes are not supported: ${this.name}`);
      return;
    }
    if (["style"].includes(this.name)) {
      console.error(`style attribute is not allowed. Use ":" action instead.`);
      return;
    }
    const parent = env.customData.get(parentVNodeKey)! as VNode;
    const local = env.context;
    parent.attributes[this.name] = () => {
      const previousContext = env.context;
      env.context = local;
      const attr = env.evaluate(this.value) as string;
      env.context = previousContext;
      return attr;
    };
  }
}
