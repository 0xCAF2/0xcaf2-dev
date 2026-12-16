export class CssDeclarationContainer {
  private readonly property: string;
  private readonly value: () => string;

  constructor(property: string, value: () => string) {
    this.property = property;
    this.value = value;
  }

  get declaration(): string {
    return `${this.property}: ${this.value()}`;
  }
}
