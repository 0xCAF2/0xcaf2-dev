import type { Action, Environment, Expression } from "calcium-js";
import type { VNode } from "../live-view/v-node.ts";

export class Style implements Action {
  public readonly name: string;
  public readonly value: Expression;

  constructor(name: string, value: Expression) {
    this.name = name;
    this.value = value;
  }

  execute(env: Environment) {
    const parent = env.customData.get("parent")! as VNode;
    const local = env.context;

    parent.styles[this.name] = () => {
      const previousContext = env.context;
      env.context = local;
      const value = env.evaluate(this.value) as string;
      env.context = previousContext;
      return value;
    };
  }
}
