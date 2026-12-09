import type { Action, Environment, Expression } from "calcium-js";
import { VNode } from "../worker/v-node.ts";

export class DynamicText implements Action {
  public readonly value: Expression;

  constructor(value: Expression) {
    this.value = value;
  }

  execute(env: Environment) {
    const parent = env.customData.get("parent")! as VNode;
    parent.children.push(new VNode({ content: () => env.evaluate(this.value) as string }));
  }
}
