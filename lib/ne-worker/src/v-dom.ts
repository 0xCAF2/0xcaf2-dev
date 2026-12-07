export class VDom {
  public readonly tagName?: string;
  public readonly children: VDom[] = [];
  public readonly content?: string;

  constructor({ tagName, content }: { tagName?: string; content?: string }) {
    this.tagName = tagName;
    this.content = content;
  }
}
