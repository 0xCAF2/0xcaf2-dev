import type { Action, Environment } from "calcium-js";
import { TagBlock } from "../live-view/tag-block.ts";

export class NodeElement implements Action {
  public readonly tagName: string;

  constructor(tagName: string) {
    this.tagName = tagName;
  }

  execute(env: Environment): void {
    if (["script"].includes(this.tagName)) {
      throw new Error(`${this.tagName} tags are not allowed`);
    }
    const tagBlock = new TagBlock(this.tagName, env.address);
    tagBlock.willEnter(env);
  }
}
