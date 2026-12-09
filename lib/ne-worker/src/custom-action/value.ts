import type { Action, Environment, Reference } from "calcium-js";

export class Value implements Action {
  public readonly ref: Reference;
  public readonly id: string;

  constructor(ref: Reference, id: string) {
    this.ref = ref;
    this.id = id;
  }

  execute(env: Environment): void {
    const elem = document.getElementById(this.id) as HTMLInputElement | HTMLTextAreaElement;
    if (elem) {
      this.ref.assign(elem.value, env);
    }
  }
}
