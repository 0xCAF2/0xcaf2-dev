import type { Action, Environment, Expression } from "calcium-js";
import type { VNode } from "../live-view/v-node.ts";
import { parentVNodeKey } from "../live-view/v-node.ts";
import { parentSelectorKey } from "./css-selector.ts";
import type { CssStyleContainer } from "../live-view/css-style-container.ts";

export class CssDeclaration implements Action {
  public readonly property: string;
  public readonly value: Expression;

  constructor(name: string, value: Expression) {
    this.property = name;
    this.value = value;
  }

  execute(env: Environment) {
    const parentVNode = env.customData.get(parentVNodeKey)! as VNode;
    const local = env.context;
    const value = () => {
      const previousContext = env.context;
      env.context = local;
      const v = env.evaluate(this.value) as string;
      env.context = previousContext;
      return v;
    };

    if (parentVNode.tagName === "style") {
      const parentSelector = env.customData.get(parentSelectorKey) as CssStyleContainer;
      parentSelector.addDeclaration(this.property, value());
    } else {
      parentVNode.styles.addInline(this.property, value);
    }
  }
}
