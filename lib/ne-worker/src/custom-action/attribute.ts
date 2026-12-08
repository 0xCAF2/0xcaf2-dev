import type { Action, Environment, Expression } from "calcium-js";
import type { VNode } from "../v-node.ts";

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
    const value = env.evaluate(this.value) as string;
    parent.attributes[name] = value;
  }
}
