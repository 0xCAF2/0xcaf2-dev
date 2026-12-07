import type { Action, Environment } from "calcium-js";
import { TagBlock } from "../tag-block";
import { VDom } from "../v-dom";

export class Html implements Action {
  execute(env: Environment): void {
    // const root = new VDom({ tagName: "div" });
    // env.customData.set("parent", root);
    const rootTagBlock = new TagBlock("div", env.address);
    rootTagBlock.willEnter(env);
  }
}
