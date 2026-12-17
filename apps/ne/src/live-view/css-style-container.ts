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

  get declarationLines(): string {
    return this.declarations.map((d) => `${d.declaration};`).join("\n");
  }

  addRule(selector: string) {
    this.children.push(new CssStyleContainer(selector, this.declarations));
  }

  get rules(): string {
    if (this.children.length > 0) {
      return this.children
        .map((r) => `${r.selector} {\n${r.declarationLines} ${r.rules} \n}`)
        .join("\n");
    } else {
      return "";
    }
  }
}
