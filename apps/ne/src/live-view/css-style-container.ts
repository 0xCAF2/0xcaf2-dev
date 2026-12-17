import { CssDeclarationContainer } from "./css-declaration-container";

export class CssStyleContainer {
  private readonly declarations: CssDeclarationContainer[];
  public readonly selector: string;
  private readonly children: CssStyleContainer[] = [];

  constructor(selector: string = "", declarations: CssDeclarationContainer[] = []) {
    this.selector = selector;
    this.declarations = declarations;
  }

  addInline(property: string, value: () => string) {
    this.declarations.push(new CssDeclarationContainer(property, value));
  }

  get inlines(): { style: string } | {} {
    return this.declarations.length === 0
      ? {}
      : { style: this.declarations.map((d) => d.declaration).join("; ") };
  }

  addDeclaration(property: string, value: string) {
    this.addInline(property, () => value);
  }

  getDeclarationLines(indent: number): string {
    return this.declarations.map((d) => `${"  ".repeat(indent)}${d.declaration};`).join("\n");
  }

  addRule(selector: string) {
    const child = new CssStyleContainer(selector);
    this.children.push(child);
    return child;
  }

  getRules(indent: number): string {
    if (this.selector) {
      return (
        `${"  ".repeat(indent)}${this.selector} {\n` +
        `${this.getDeclarationLines(indent + 1)}\n` +
        `${this.children.map((c) => `\n${c.getRules(indent + 1)}`).join("")}` +
        `${"  ".repeat(indent)}}\n`
      );
    } else {
      return this.children.map((c) => c.getRules(indent)).join("");
    }
  }
}
