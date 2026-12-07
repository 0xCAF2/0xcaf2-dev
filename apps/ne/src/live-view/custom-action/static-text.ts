import type { Action, Environment, Expression } from "calcium-js";
import { VDom } from "../v-dom";

export class StaticText implements Action {
  public readonly text: Expression;

  constructor(text: Expression) {
    this.text = text;
  }

  execute(env: Environment): void {
    const parent = env.customData.get("parent") as VDom;
    const text = env.evaluate(this.text)?.toString();
    parent.children.push(new VDom({ content: text }));
  }
}
