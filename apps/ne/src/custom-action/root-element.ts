import type { Action, Environment } from "calcium-js";
import { TagBlock } from "../live-view/tag-block.ts";

export class RootElement implements Action {
  execute(env: Environment): void {
    const rootTagBlock = new TagBlock("div", env.address);
    rootTagBlock.willEnter(env);
  }
}
