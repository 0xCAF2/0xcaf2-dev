import type { Action, Environment, Expression } from "calcium-js";
import type { VNode } from "../worker/v-node.ts";

export class Attribute implements Action {
  public readonly name: Expression;
  public readonly value: Expression;

  constructor(name: Expression, value: Expression) {
    this.name = name;
    this.value = value;
  }

  execute(env: Environment) {
    const parent = env.customData.get("parent")! as VNode;
    const name = env.evaluate(this.name) as string;
    if (name.toLowerCase().startsWith("on")) {
      console.error(`Event attributes are not supported: ${name}`);
      return;
    }
    parent.attributes[name] = () => env.evaluate(this.value) as string;
  }
}
