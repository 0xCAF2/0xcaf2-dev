import { Block, Kind, Result, type Action, type Environment } from "calcium-js";
import { parentVNodeKey, VNode } from "../live-view/v-node";
import type { CssStyleContainer } from "../live-view/css-style-container";

export class CssSelector implements Action {
  public readonly selector: string;

  constructor(selector: string) {
    this.selector = selector;
  }

  execute(env: Environment) {
    const parentVNode = env.customData.get(parentVNodeKey) as VNode;
    if (parentVNode.tagName !== "style") {
      console.error("CSS selector must be used inside <style> action.");
      return;
    }
    const parentSelector = (env.customData.get(parentSelectorKey) ??
      (env.customData.get(parentVNodeKey) as VNode).styles) as CssStyleContainer;

    const block = new Block(
      Kind.Custom,
      env.address,
      () => {
        const childSelector = parentSelector.addRule(this.selector);
        env.customData.set(parentSelectorKey, childSelector);
        return true;
      },
      (env) => {
        env.customData.set(parentSelectorKey, parentSelector);
        env.address.shift(-1);
        return Result.Shifted;
      },
    );
    block.willEnter(env);
  }
}

export const parentSelectorKey = "parentSelector";
