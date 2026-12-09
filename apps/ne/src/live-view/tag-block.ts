import { Address, Block, Kind, Result } from "calcium-js";
import { VNode } from "../worker/v-node.ts";

export class TagBlock extends Block {
  public readonly tagName: string;

  constructor(tagName: string, addr: Address) {
    let parentTag: VNode | undefined;

    super(
      Kind.Custom,
      addr,
      (env) => {
        parentTag = env.customData.get("parent");
        env.customData.set("parent", new VNode({ tagName: this.tagName }));
        return true;
      },
      (env) => {
        if (parentTag && env.customData.get("parent") !== parentTag) {
          parentTag.children.push(env.customData.get("parent"));
          env.customData.set("parent", parentTag);
        }
        env.address.shift(-1);
        return Result.Shifted;
      },
    );
    this.tagName = tagName;
  }
}
