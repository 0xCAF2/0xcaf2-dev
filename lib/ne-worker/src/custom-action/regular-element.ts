import type { Action, Environment } from "calcium-js";
import { TagBlock } from "../tag-block.ts";

export class RegularElement implements Action {
  public readonly tagName: string;

  constructor(tagName: string) {
    this.tagName = tagName;
  }

  execute(env: Environment): void {
    if (["br", "img", "input", "hr", "meta", "link"].includes(this.tagName)) {
      console.error(`Self-closing tag <${this.tagName}> cannot be used as a regular tag.`);
      return;
    }
    const tagBlock = new TagBlock(this.tagName, env.address);
    tagBlock.willEnter(env);
  }
}
