export class VNode {
  public readonly tagName?: string;
  public readonly children: VNode[] = [];
  public readonly content?: string;

  constructor({ tagName, content }: { tagName?: string; content?: string }) {
    this.tagName = tagName;
    this.content = content;
  }
}
