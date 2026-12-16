import type { Action, Environment, Expression } from "calcium-js";
import { VNode, parentVNodeKey } from "../live-view/v-node.ts";

export class StaticText implements Action {
  public readonly text: Expression;

  constructor(text: Expression) {
    this.text = text;
  }

  execute(env: Environment): void {
    const parent = env.customData.get(parentVNodeKey) as VNode;
    const text = env.evaluate(this.text)?.toString();
    parent.children.push(new VNode({ content: text }));
  }
}
