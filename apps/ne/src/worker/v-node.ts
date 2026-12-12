export class VNode {
  public readonly tagName?: string;
  public readonly children: VNode[] = [];
  public readonly content?: string | (() => string);
  public readonly attributes: Record<string, () => string> = {};
  public readonly styles: Record<string, () => string> = {};
  public readonly eventListeners: Record<string, () => void> = {};

  public willBeCleared: boolean = false;

  constructor({ tagName, content }: { tagName?: string; content?: string | (() => string) }) {
    this.tagName = tagName;
    this.content = content;
  }
}
