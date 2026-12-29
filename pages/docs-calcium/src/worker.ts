import * as Ca from "calcium-js";

class Print implements Ca.Action {
  public readonly value: Ca.Expression;

  constructor(value: Ca.Expression) {
    this.value = value;
  }

  execute(env: Ca.Environment): void {
    const evaluatedValue = env.evaluate(this.value);
    postMessage({ print: evaluatedValue });
  }
}

onmessage = (e) => {
  const code = e.data.code;
  const runtime = new Ca.Runtime(code);
  runtime.defineAction("print", (stmt, exprParser) => {
    const value = exprParser.readExpr(stmt[Ca.Index.Statement.FirstArg]);
    return new Print(value);
  });
  runtime.run();
};
