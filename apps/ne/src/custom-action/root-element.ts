import type { Action, Environment } from "calcium-js";
import { TagBlock } from "../live-view/tag-block.ts";

export class RootElement implements Action {
  execute(env: Environment): void {
    // const root = new VDom({ tagName: "div" });
    // env.customData.set("parent", root);
    const rootTagBlock = new TagBlock("div", env.address);
    rootTagBlock.willEnter(env);
  }
}
