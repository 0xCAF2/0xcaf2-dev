import { Block, Kind, Result, type Action, type Environment } from "calcium-js";
import { parentVNodeKey, VNode } from "../live-view/v-node";

export class CssSelector implements Action {
  public readonly selector: string;

  constructor(selector: string) {
    this.selector = selector;
  }

  execute(env: Environment) {
    const block = new Block(
      Kind.Custom,
      env.address,
      () => true,
      (env) => {
        const parentVNode = env.customData.get(parentVNodeKey) as VNode;
        parentVNode.styles.addRule(this.selector);
        env.address.shift(-1);
        return Result.Shifted;
      },
    );
    block.willEnter(env);
  }
}
