import { Index, Runtime, type Action, type Environment, type Expression } from "calcium-js";

class Print implements Action {
  arg: Expression;

  constructor(arg: Expression) {
    this.arg = arg;
  }

  execute(env: Environment): void {
    const result = env.evaluate(this.arg);
    document.getElementById("output")!.textContent += String(result);
  }
}

export function runCalcium(json: any) {
  const runtime = new Runtime(json);
  runtime.defineAction("print", (stmt, exprParser) => {
    return new Print(exprParser.readExpr(stmt[Index.Statement.FirstArg]));
  });
  return runtime.run();
}
