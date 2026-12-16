import { Address, Block, Kind, Result } from "calcium-js";
import { parentVNodeKey, VNode } from "./v-node.ts";

export class TagBlock extends Block {
  public readonly tagName: string;

  constructor(tagName: string, addr: Address) {
    let parentTag: VNode | undefined;

    super(
      Kind.Custom,
      addr,
      (env) => {
        parentTag = env.customData.get(parentVNodeKey);
        env.customData.set(parentVNodeKey, new VNode({ tagName: this.tagName }));
        return true;
      },
      (env) => {
        if (parentTag && env.customData.get(parentVNodeKey) !== parentTag) {
          parentTag.children.push(env.customData.get(parentVNodeKey));
          env.customData.set(parentVNodeKey, parentTag);
        }
        env.address.shift(-1);
        return Result.Shifted;
      },
    );
    this.tagName = tagName;
  }
}
