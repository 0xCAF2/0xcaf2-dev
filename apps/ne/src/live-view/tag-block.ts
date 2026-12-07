import { Address, Block, Kind, Result } from "calcium-js";
import { VDom } from "./v-dom";

export class TagBlock extends Block {
  public readonly tagName: string;

  constructor(tagName: string, addr: Address) {
    let parentTag: VDom | undefined;

    super(
      Kind.Custom,
      addr,
      (env) => {
        parentTag = env.customData.get("parent");
        env.customData.set("parent", new VDom({ tagName: this.tagName }));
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
