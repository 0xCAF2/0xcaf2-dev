import type { Action, Environment, Reference } from "calcium-js";

export class Value implements Action {
  public readonly ref: Reference;
  public readonly id: string;

  constructor(ref: Reference, id: string) {
    this.ref = ref;
    this.id = id;
  }

  execute(env: Environment): void {
    const root = document.getElementById("ne-viewer")?.shadowRoot;
    const elem = root?.querySelector(`[data-ne-id="${this.id}"]`);

    let value: any = null;
    if (elem instanceof HTMLInputElement) {
      switch (elem.type) {
        case "checkbox":
          value = elem.checked;
          break;
        default:
          value = elem.value;
      }
    }
    if (elem instanceof HTMLTextAreaElement) {
      value = elem.value;
    }
    if (elem instanceof HTMLSelectElement) {
      value = elem.value;
    }
    if (elem instanceof HTMLDivElement) {
      value = elem.textContent;
    }
    this.ref.assign(value, env);
  }
}
