import type { Action, Environment, Expression } from "calcium-js";
import { VNode, parentVNodeKey } from "../live-view/v-node.ts";

export class DynamicText implements Action {
  public readonly value: Expression;

  constructor(value: Expression) {
    this.value = value;
  }

  execute(env: Environment) {
    const parent = env.customData.get(parentVNodeKey)! as VNode;
    const local = env.context;

    parent.children.push(
      new VNode({
        content: () => {
          const previousContext = env.context;
          env.context = local;
          const text = env.evaluate(this.value) as string;
          env.context = previousContext;
          return text;
        },
      }),
    );
  }
}
