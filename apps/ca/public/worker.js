// ../../node_modules/.bun/calcium-js@0.11.3+0fcd2c4453254f4b/node_modules/calcium-js/dist/rolldown-runtime-D3KUYPsf.mjs
var __defProp = Object.defineProperty;
var __exportAll = (all, flags) => {
  let target = Object.setPrototypeOf({}, null);
  for (var name in all)
    __defProp(target, name, {
      get: all[name],
      enumerable: true
    });
  if (!(flags & 1))
    __defProp(target, Symbol.toStringTag, { value: "Module" });
  return flags & 2 ? target : Object.preventExtensions(target);
};

// ../../node_modules/.bun/calcium-js@0.11.3+0fcd2c4453254f4b/node_modules/calcium-js/dist/src-D6pdSdrj.mjs
var actionTable = /* @__PURE__ */ new Map;
var Address = class Address {
  indent;
  line;
  module;
  calls;
  constructor(indent, line, module, calls = 0) {
    this.indent = indent;
    this.line = line;
    this.module = module;
    this.calls = calls;
  }
  clone() {
    return new Address(this.indent, this.line, this.module, this.calls);
  }
  isLocatedAt(address) {
    return this.indent === address.indent && this.line === address.line && this.module === address.module && this.calls === address.calls;
  }
  jump(to) {
    this.indent = to.indent;
    this.line = to.line;
    this.module = to.module;
  }
  shift(deltaX) {
    this.indent += deltaX;
  }
  skip(deltaY) {
    this.line += deltaY;
  }
};
var Kind = /* @__PURE__ */ function(Kind) {
  Kind["Call"] = "Call";
  Kind["For"] = "For";
  Kind["IfOrElseIfOrElse"] = "IfOrElseIfOrElse";
  Kind["IfContainer"] = "IfContainer";
  Kind["While"] = "While";
  Kind["Custom"] = "Custom";
  return Kind;
}({});
var Result = /* @__PURE__ */ function(Result) {
  Result[Result["Invalid"] = 0] = "Invalid";
  Result[Result["Jumpped"] = 1] = "Jumpped";
  Result[Result["Shifted"] = 2] = "Shifted";
  return Result;
}({});
var Block = class {
  kind;
  address;
  enter;
  exit;
  constructor(kind, address, enter, exit) {
    this.kind = kind;
    this.address = address;
    this.enter = enter;
    this.exit = exit;
    this.address = address.clone();
  }
  willEnter(env) {
    env.address = this.address.clone();
    if (this.enter(env)) {
      env.address.shift(1);
      env.blocks.push(this);
    }
  }
  didExit(env) {
    env.blocks.pop();
    return this.exit(env);
  }
};
var CallingAction = class {
  addr;
  act;
  constructor(addr, act) {
    this.addr = addr.clone();
    this.act = act;
  }
};
var indexes_exports = /* @__PURE__ */ __exportAll({
  ArrayLiteral: () => ArrayLiteral,
  Assign: () => Assign$1,
  BinaryOperator: () => BinaryOperator$2,
  Call: () => Call$1,
  Comment: () => Comment$1,
  Conditional: () => Conditional$1,
  ExprStmt: () => ExprStmt$1,
  Expression: () => Expression$1,
  ForOf: () => ForOf$1,
  Function: () => Function,
  New: () => New$1,
  Num: () => Num,
  ObjectLiteral: () => ObjectLiteral,
  Property: () => Property$1,
  Return: () => Return$1,
  Statement: () => Statement,
  Subscript: () => Subscript$1,
  UnaryOperator: () => UnaryOperator$2,
  Variable: () => Variable$1
});
var Statement = /* @__PURE__ */ function(Statement) {
  Statement[Statement["Indent"] = 0] = "Indent";
  Statement[Statement["Options"] = 1] = "Options";
  Statement[Statement["Keyword"] = 2] = "Keyword";
  Statement[Statement["FirstArg"] = 3] = "FirstArg";
  return Statement;
}({});
var Assign$1 = /* @__PURE__ */ function(Assign) {
  Assign[Assign["Lhs"] = 3] = "Lhs";
  Assign[Assign["Rhs"] = 4] = "Rhs";
  return Assign;
}({});
var Comment$1 = /* @__PURE__ */ function(Comment) {
  Comment[Comment["Text"] = 3] = "Text";
  return Comment;
}({});
var Conditional$1 = /* @__PURE__ */ function(Conditional) {
  Conditional[Conditional["Expr"] = 3] = "Expr";
  return Conditional;
}({});
var ExprStmt$1 = /* @__PURE__ */ function(ExprStmt) {
  ExprStmt[ExprStmt["Expr"] = 3] = "Expr";
  return ExprStmt;
}({});
var ForOf$1 = /* @__PURE__ */ function(ForOf) {
  ForOf[ForOf["VariableName"] = 3] = "VariableName";
  ForOf[ForOf["Iterable"] = 4] = "Iterable";
  return ForOf;
}({});
var Function = /* @__PURE__ */ function(Function) {
  Function[Function["Name"] = 3] = "Name";
  Function[Function["Parameters"] = 4] = "Parameters";
  return Function;
}({});
var Return$1 = /* @__PURE__ */ function(Return) {
  Return[Return["Expr"] = 3] = "Expr";
  return Return;
}({});
var Expression$1 = /* @__PURE__ */ function(Expression) {
  Expression[Expression["Keyword"] = 0] = "Keyword";
  return Expression;
}({});
var ArrayLiteral = /* @__PURE__ */ function(ArrayLiteral) {
  ArrayLiteral[ArrayLiteral["Elements"] = 1] = "Elements";
  return ArrayLiteral;
}({});
var BinaryOperator$2 = /* @__PURE__ */ function(BinaryOperator) {
  BinaryOperator[BinaryOperator["Left"] = 1] = "Left";
  BinaryOperator[BinaryOperator["Right"] = 2] = "Right";
  return BinaryOperator;
}({});
var Call$1 = /* @__PURE__ */ function(Call) {
  Call[Call["FuncRef"] = 1] = "FuncRef";
  Call[Call["Args"] = 2] = "Args";
  return Call;
}({});
var New$1 = /* @__PURE__ */ function(New) {
  New[New["Class"] = 1] = "Class";
  New[New["Args"] = 2] = "Args";
  return New;
}({});
var Num = /* @__PURE__ */ function(Num) {
  Num[Num["Value"] = 1] = "Value";
  return Num;
}({});
var ObjectLiteral = /* @__PURE__ */ function(ObjectLiteral) {
  ObjectLiteral[ObjectLiteral["Properties"] = 1] = "Properties";
  return ObjectLiteral;
}({});
var Property$1 = /* @__PURE__ */ function(Property) {
  Property[Property["ReferredObj"] = 1] = "ReferredObj";
  Property[Property["PropertyName"] = 2] = "PropertyName";
  return Property;
}({});
var Subscript$1 = /* @__PURE__ */ function(Subscript) {
  Subscript[Subscript["ReferredObj"] = 1] = "ReferredObj";
  Subscript[Subscript["IndexExpr"] = 2] = "IndexExpr";
  return Subscript;
}({});
var UnaryOperator$2 = /* @__PURE__ */ function(UnaryOperator) {
  UnaryOperator[UnaryOperator["Operand"] = 1] = "Operand";
  return UnaryOperator;
}({});
var Variable$1 = /* @__PURE__ */ function(Variable) {
  Variable[Variable["Name"] = 1] = "Name";
  return Variable;
}({});
var CannotAccessElement = class extends Error {
};
var ActionNotDefined = class extends Error {
  keyword;
  constructor(keyword) {
    super(`${keyword} not defined.`);
    this.keyword = keyword;
  }
};
var FunctionCalled = class extends Error {
};
var InvalidBreak = class extends Error {
};
var InvalidContinue = class extends Error {
};
var InvalidEnd = class extends Error {
};
var NameNotFound = class extends Error {
  name;
  constructor(name) {
    super(`${name} not found.`);
    this.name = name;
  }
};
var NotCallable = class extends Error {
};
var PropertyDoesNotExist = class extends Error {
  name;
  constructor(name) {
    super(`${name} does not exist.`);
    this.name = name;
  }
};
var UnknownExpr = class extends Error {
};
var Namespace = class {
  parent;
  options;
  dict = /* @__PURE__ */ new Map;
  constructor(parent, options = {
    canAccessWindow: false,
    enableGlobal: false
  }) {
    this.parent = parent;
    this.options = options;
  }
  createModule() {
    const moduleObj = Object.create(null);
    for (const [key, value] of this.dict.entries())
      moduleObj[key] = value;
    return moduleObj;
  }
  get(key) {
    return this.dict.get(key);
  }
  lookUp(key) {
    if (this.dict.has(key))
      return this.dict.get(key);
    if (this.parent !== undefined)
      return this.parent.lookUp(key);
    try {
      if (this.options.canAccessWindow)
        return window[key];
      if (this.options.enableGlobal)
        return global[key];
      throw new NameNotFound(key);
    } catch {
      throw new NameNotFound(key);
    }
  }
  register(key, value) {
    this.dict.set(key, value);
  }
  get nestingScope() {
    return this.parent;
  }
};
var BinaryOperator$1 = /* @__PURE__ */ function(BinaryOperator) {
  BinaryOperator["Addition"] = "+";
  BinaryOperator["Subtraction"] = "-";
  BinaryOperator["Multiplication"] = "*";
  BinaryOperator["Exponentiation"] = "**";
  BinaryOperator["Division"] = "/";
  BinaryOperator["Remainder"] = "%";
  BinaryOperator["Equal"] = "===";
  BinaryOperator["NotEqual"] = "!==";
  BinaryOperator["GreaterThan"] = ">";
  BinaryOperator["GreaterThanOrEqual"] = ">=";
  BinaryOperator["LessThan"] = "<";
  BinaryOperator["LessThanOrEqual"] = "<=";
  BinaryOperator["And"] = "&&";
  BinaryOperator["Or"] = "||";
  BinaryOperator["BitwiseAnd"] = "&";
  BinaryOperator["BitwiseOr"] = "|";
  BinaryOperator["BitwiseXor"] = "^";
  BinaryOperator["LeftShift"] = "<<";
  BinaryOperator["RightShift"] = ">>";
  return BinaryOperator;
}({});
var UnaryOperator$1 = /* @__PURE__ */ function(UnaryOperator) {
  UnaryOperator["BitwiseNot"] = "~";
  UnaryOperator["Minus"] = "-_";
  UnaryOperator["Not"] = "!";
  UnaryOperator["TypeOf"] = "typeof";
  UnaryOperator["PreIncrement"] = "++_";
  UnaryOperator["PreDecrement"] = "--_";
  UnaryOperator["PostIncrement"] = "_++";
  UnaryOperator["PostDecrement"] = "_--";
  return UnaryOperator;
}({});
var BinaryOperator = class {
  operator;
  left;
  right;
  constructor(operator, left, right) {
    this.operator = operator;
    this.left = left;
    this.right = right;
  }
  evaluate(env) {
    const l = env.evaluate(this.left);
    const r = env.evaluate(this.right);
    switch (this.operator) {
      case "+":
        return l + r;
      case "&&":
        return l && r;
      case "&":
        return l & r;
      case "|":
        return l | r;
      case "^":
        return l ^ r;
      case "/":
        return l / r;
      case "===":
        return l === r;
      case "**":
        return l ** r;
      case ">":
        return l > r;
      case ">=":
        return l >= r;
      case "<<":
        return l << r;
      case "<":
        return l < r;
      case "<=":
        return l <= r;
      case "*":
        return l * r;
      case "!==":
        return l !== r;
      case "||":
        return l || r;
      case "%":
        return l % r;
      case ">>":
        return l >> r;
      case "-":
        return l - r;
      default:
        throw new Error(`${this.operator} not implemented`);
    }
  }
};
var calledByUser = /* @__PURE__ */ Symbol("callByUser");
var Call = class {
  funcRef;
  args;
  returnedValue;
  isCalled = false;
  isReturned = false;
  constructor(funcRef, args) {
    this.funcRef = funcRef;
    this.args = args;
  }
  evaluate(env) {
    const evaluatedArgs = this.args.map((a) => env.evaluate(a));
    const func = env.evaluate(this.funcRef);
    if (!this.isCalled) {
      this.isCalled = true;
      if (typeof func === "function") {
        const thisObj = env.thisObj;
        env.thisObj = undefined;
        const f = Reflect.get(func, calledByUser);
        if (f)
          this.returnedValue = f().apply(thisObj, evaluatedArgs);
        else
          this.returnedValue = func.apply(thisObj, evaluatedArgs);
        this.isReturned = true;
        return this.returnedValue;
      } else
        throw new NotCallable;
    } else {
      if (!this.isReturned) {
        this.isReturned = true;
        this.returnedValue = env.returnedValue;
        env.returnedValue = undefined;
      }
      return this.returnedValue;
    }
  }
};
var New = class {
  klass;
  args;
  constructor(klass, args) {
    this.klass = klass;
    this.args = args;
  }
  evaluate(env) {
    return new (env.evaluate(this.klass))(...this.args.map((a) => env.evaluate(a)));
  }
};
var Property = class {
  referredObj;
  propertyName;
  constructor(referredObj, propertyName) {
    this.referredObj = referredObj;
    this.propertyName = propertyName;
  }
  assign(value, env) {
    let target = env.evaluate(this.referredObj);
    target[this.propertyName] = value;
  }
  evaluate(env) {
    const ref = env.evaluate(this.referredObj);
    if (ref === null || ref === undefined || typeof ref === "boolean")
      throw new PropertyDoesNotExist(this.propertyName);
    const value = ref[this.propertyName];
    if (typeof value === "function")
      env.thisObj = ref;
    return value;
  }
};
var Subscript = class {
  referredObj;
  index;
  constructor(referredObj, index) {
    this.referredObj = referredObj;
    this.index = index;
  }
  assign(rhs, env) {
    const indexValue = env.evaluate(this.index);
    if (!(typeof indexValue === "number" || typeof indexValue === "string"))
      throw new CannotAccessElement;
    const rhsValue = env.evaluate(rhs);
    const ref = env.evaluate(this.referredObj);
    ref[indexValue] = rhsValue;
  }
  evaluate(env) {
    const indexValue = env.evaluate(this.index);
    if (!(typeof indexValue === "number" || typeof indexValue === "string"))
      throw new CannotAccessElement;
    return env.evaluate(this.referredObj)[indexValue];
  }
};
var UnaryOperator = class {
  operator;
  operand;
  constructor(operator, operand) {
    this.operator = operator;
    this.operand = operand;
  }
  evaluate(env) {
    const value = env.evaluate(this.operand);
    switch (this.operator) {
      case "!":
        return !value;
      case "-_":
        if (typeof value === "number" || typeof value === "bigint")
          return -value;
        else
          throw new Error("- not supported");
      case "~":
        if (typeof value === "number" || typeof value === "bigint")
          return ~value;
        else
          throw new Error("~ not supported");
      case "typeof":
        return typeof value;
      case "++_":
        if (typeof value === "number" || typeof value === "bigint") {
          const assignable = this.operand;
          const newValue = value + 1;
          assignable.assign(newValue, env);
          return newValue;
        } else
          throw new Error("++ not supported");
      case "--_":
        if (typeof value === "number" || typeof value === "bigint") {
          const assignable = this.operand;
          const newValue = value - 1;
          assignable.assign(newValue, env);
          return newValue;
        } else
          throw new Error("-- not supported");
      case "_++":
        if (typeof value === "number" || typeof value === "bigint") {
          const assignable = this.operand;
          const newValue = value + 1;
          assignable.assign(newValue, env);
          return value;
        } else
          throw new Error("++ not supported");
      case "_--":
        if (typeof value === "number" || typeof value === "bigint") {
          const assignable = this.operand;
          const newValue = value - 1;
          assignable.assign(newValue, env);
          return value;
        } else
          throw new Error("-- not supported");
      default:
        throw new Error(`${this.operator} not implemented`);
    }
  }
};
var Variable = class {
  name;
  constructor(name) {
    this.name = name;
  }
  assign(value, env) {
    env.context.register(this.name, value);
  }
  evaluate(env) {
    return env.context.lookUp(this.name);
  }
};
var Environment = class {
  address = new Address(1, 0, "main");
  blocks = [];
  calls = [];
  code = /* @__PURE__ */ new Map;
  context;
  customData = /* @__PURE__ */ new Map;
  parser;
  reachedEnd = false;
  returnedValue;
  stack = [];
  thisObj;
  constructor(parser, options, code = []) {
    this.code.set("main", code);
    this.context = new Namespace(undefined, options);
    this.parser = parser;
  }
  evaluate(value) {
    if (value instanceof Variable || value instanceof Property || value instanceof Subscript || value instanceof Call || value instanceof New || value instanceof BinaryOperator || value instanceof UnaryOperator)
      return value.evaluate(this);
    else if (Array.isArray(value))
      return value.map((v) => value === v ? v : this.evaluate(v));
    else
      return value;
  }
  skipToNextLine() {
    let nextIndex;
    outer:
      while (true) {
        nextIndex = this.address.line + 1;
        if (nextIndex >= this.currentModule.length)
          return;
        inner:
          while (true) {
            const nextIndent = this.currentModule[nextIndex][0];
            const delta = this.address.indent - nextIndent;
            if (delta > 0) {
              for (let i = 0;i < delta; ++i)
                if (this.blocks.at(-1).didExit(this) === 1)
                  continue outer;
              break outer;
            } else if (delta === 0)
              break outer;
            else {
              nextIndex += 1;
              continue inner;
            }
          }
      }
    this.address.line = nextIndex;
  }
  get currentModule() {
    return this.code.get(this.address.module);
  }
};
var Assign = class {
  lhs;
  rhs;
  constructor(lhs, rhs) {
    this.lhs = lhs;
    this.rhs = rhs;
  }
  execute(env) {
    const rhsValue = env.evaluate(this.rhs);
    this.lhs.assign(rhsValue, env);
  }
};
actionTable.set("=", (stmt, exprParser) => {
  return new Assign(exprParser.readRef(stmt[3]), exprParser.readExpr(stmt[4]));
});
var Break = class {
  execute(env) {
    while (true) {
      const block = env.blocks.pop();
      if (block?.kind === "While" || block?.kind === "For") {
        env.address.shift(-1);
        break;
      } else if (block?.kind === "IfContainer" || block?.kind === "IfOrElseIfOrElse") {
        env.address.shift(-1);
        continue;
      } else
        throw new InvalidBreak;
    }
  }
};
actionTable.set("break", () => {
  return new Break;
});
var Comment = class {
  text;
  constructor(text) {
    this.text = text;
  }
  execute(env) {}
};
actionTable.set("//", (stmt) => {
  return new Comment(stmt[3]);
});
var Continue = class {
  execute(env) {
    while (true) {
      const block = env.blocks.pop();
      if (block?.kind === "While" || block?.kind === "For") {
        block.willEnter(env);
        break;
      } else if (block?.kind === "IfContainer" || block?.kind === "IfOrElseIfOrElse") {
        env.address.shift(-1);
        continue;
      } else
        throw new InvalidContinue;
    }
  }
};
actionTable.set("continue", () => {
  return new Continue;
});
var Conditional = class {
  execute(env) {
    if (this.isSatisfied(env))
      new Block("IfOrElseIfOrElse", env.address, () => true, (env) => {
        env.address.shift(-2);
        env.blocks.pop();
        return 1;
      }).willEnter(env);
  }
};
var Else = class extends Conditional {
  isSatisfied(env) {
    return true;
  }
};
actionTable.set("else", () => {
  return new Else;
});
var If = class extends Conditional {
  condition;
  constructor(condition) {
    super();
    this.condition = condition;
  }
  isSatisfied(env) {
    return env.evaluate(this.condition) ? true : false;
  }
};
actionTable.set("if", (stmt, exprParser) => {
  return new If(exprParser.readExpr(stmt[3]));
});
var ElseIf = class extends If {
};
actionTable.set("else if", (stmt, exprParser) => {
  return new ElseIf(exprParser.readExpr(stmt[3]));
});
var End = class {
  execute(env) {
    env.reachedEnd = true;
  }
};
actionTable.set("end", () => {
  return new End;
});
var ExprStmt = class {
  expr;
  constructor(expr) {
    this.expr = expr;
  }
  execute(env) {
    env.evaluate(this.expr);
  }
};
actionTable.set("expr", (stmt, exprParser) => {
  return new ExprStmt(exprParser.readExpr(stmt[3]));
});
var ForOf = class {
  variableName;
  iterable;
  constructor(variableName, iterable) {
    this.variableName = variableName;
    this.iterable = iterable;
  }
  execute(env) {
    const iterator = env.evaluate(this.iterable)[Symbol.iterator]();
    const block = new Block("For", env.address, (env) => {
      const nextObj = iterator.next();
      if (nextObj.done)
        return false;
      env.context.register(this.variableName, nextObj.value);
      return true;
    }, (env) => {
      block.willEnter(env);
      return 1;
    });
    block.willEnter(env);
  }
};
actionTable.set("for of", (stmt, exprParser) => {
  return new ForOf(stmt[3], exprParser.readExpr(stmt[4]));
});
var UserDefinedFunction = class {
  funcName;
  params;
  constructor(funcName, params) {
    this.funcName = funcName;
    this.params = params;
  }
  execute(env) {
    const definedAddr = env.address.clone();
    const parentScope = env.context;
    const params = this.params;
    let isCalledByUser = false;
    function _f(...args) {
      const callerAddr = env.address.clone();
      const local = new Namespace(parentScope, parentScope?.options);
      params.forEach((p, i) => local.register(p, args[i]));
      const calleeAddr = definedAddr.clone();
      calleeAddr.calls = callerAddr.calls + 1;
      let hasExited = false;
      new Block("Call", calleeAddr, (env) => {
        env.stack.push(env.context);
        env.context = local;
        return true;
      }, (env) => {
        env.address.jump(callerAddr);
        env.address.calls -= 1;
        env.address.shift(0);
        env.address.skip(-1);
        env.context = env.stack.pop();
        hasExited = true;
        return 1;
      }).willEnter(env);
      if (isCalledByUser && !env.reachedEnd)
        throw new FunctionCalled;
      else {
        while (!hasExited) {
          env.skipToNextLine();
          const lastIndex = env.currentModule.length - 1;
          if (env.address.indent === 0) {
            if (!(env.parser.readStmt(env.currentModule.at(-1)) instanceof End))
              throw new InvalidEnd;
            break;
          } else if (env.address.line >= lastIndex)
            break;
          const line = env.currentModule[env.address.line];
          env.parser.readStmt(line).execute(env);
        }
        env.skipToNextLine();
        const returnValue = env.returnedValue;
        env.returnedValue = undefined;
        return returnValue;
      }
    }
    Reflect.set(_f, calledByUser, function() {
      isCalledByUser = true;
      return (...args) => _f(...args);
    });
    env.context.register(this.funcName, _f);
  }
};
actionTable.set("function", (stmt) => {
  return new UserDefinedFunction(stmt[3], stmt[4]);
});
var IfContainer = class {
  execute(env) {
    new Block("IfContainer", env.address, () => true, (env) => {
      env.address.shift(-1);
      return 2;
    }).willEnter(env);
  }
};
actionTable.set("ifs", () => {
  return new IfContainer;
});
var Return = class {
  hasExplicitValue;
  expr;
  constructor(...args) {
    if (args.length === 0)
      this.hasExplicitValue = false;
    else {
      this.hasExplicitValue = true;
      this.expr = args[0];
    }
  }
  execute(env) {
    env.returnedValue = env.evaluate(this.expr);
    while (true) {
      const block = env.blocks.at(-1);
      switch (block.kind) {
        case "Call":
          block.didExit(env);
          return;
        default:
          env.blocks.pop();
          continue;
      }
    }
  }
};
actionTable.set("return", (stmt, exprParser) => {
  if (stmt.length <= 3)
    return new Return;
  else
    return new Return(exprParser.readExpr(stmt[3]));
});
var While = class {
  condition;
  constructor(condition) {
    this.condition = condition;
  }
  execute(env) {
    const block = new Block("While", env.address, (env) => {
      return env.evaluate(this.condition) ? true : false;
    }, (env) => {
      block.willEnter(env);
      return 1;
    });
    block.willEnter(env);
  }
};
actionTable.set("while", (stmt, exprParser) => {
  return new While(exprParser.readExpr(stmt[3]));
});
var StatementParser = class {
  table;
  exprParser;
  constructor({ table = actionTable, exprParser = new ExpressionParser } = {}) {
    this.table = table;
    this.exprParser = exprParser;
  }
  readStmt(stmt) {
    const kw = stmt[2];
    const act = this.table.get(kw)?.(stmt, this.exprParser);
    if (act === undefined)
      throw new ActionNotDefined(kw);
    return act;
  }
};
var ExpressionParser = class {
  readArgs(elems) {
    const args = [];
    for (const arg of elems)
      args.push(this.readExpr(arg));
    return args;
  }
  readBinOp(operator, expr) {
    return new BinaryOperator(operator, this.readExpr(expr[1]), this.readExpr(expr[2]));
  }
  readExpr(elem) {
    if (typeof elem === "string" || typeof elem === "boolean" || elem === null)
      return elem;
    const kw = elem[0];
    if (kw === "num") {
      const cleaned = elem[1].replace(/_/g, "");
      if (cleaned.includes(".") || /[eE]/.test(cleaned))
        return parseFloat(cleaned);
      if (/^0[bB]/.test(cleaned))
        return parseInt(cleaned.slice(2), 2);
      if (/^0[oO]/.test(cleaned))
        return parseInt(cleaned.slice(2), 8);
      if (/^0[xX]/.test(cleaned))
        return parseInt(cleaned.slice(2), 16);
      return parseInt(cleaned, 10);
    } else if (kw === "array")
      return elem[1].map((item) => this.readExpr(item));
    else if (kw === "object") {
      const props = elem[1];
      const obj = {};
      for (const [key, value] of props)
        obj[key] = this.readExpr(value);
      return obj;
    } else if (kw === "var" || kw === "prop" || kw === "sub")
      return this.readRef(elem);
    else if (kw === "call")
      return new Call(this.readRef(elem[1]), this.readArgs(elem[2]));
    else if (kw === "new")
      return new New(this.readRef(elem[1]), this.readArgs(elem[2]));
    else if (Object.values(BinaryOperator$1).includes(kw))
      return this.readBinOp(kw, elem);
    else if (Object.values(UnaryOperator$1).includes(kw))
      return this.readUnOp(kw, elem);
    throw new UnknownExpr;
  }
  readRef(elem) {
    const kw = elem[0];
    if (kw === "var")
      return new Variable(elem[1]);
    else if (kw === "prop")
      return new Property(this.readRef(elem[1]), elem[2]);
    else if (kw === "sub")
      return new Subscript(this.readRef(elem[1]), this.readExpr(elem[2]));
    else
      throw new Error("Not implemented");
  }
  readUnOp(operator, elem) {
    return new UnaryOperator(operator, this.readExpr(elem[1]));
  }
};
var Runtime = class {
  env;
  constructor(code, options = {
    canAccessWindow: false,
    enableGlobal: false
  }, parser = new StatementParser({
    table: actionTable,
    exprParser: new ExpressionParser
  })) {
    let codeObj;
    if (typeof code === "string")
      codeObj = JSON.parse(code);
    else
      codeObj = code;
    this.env = new Environment(parser, options, codeObj);
  }
  defineAction(name, parse) {
    this.env.parser.table.set(name, parse);
  }
  defineExternalFunction(name, func) {
    this.env.context.register(name, func);
  }
  loadModule(moduleName, code) {
    let codeObj;
    if (typeof code === "string")
      codeObj = JSON.parse(code);
    else
      codeObj = code;
    this.env.code.set(moduleName, codeObj);
    const moduleContext = new Namespace;
    const previousContext = this.env.context;
    this.env.context = moduleContext;
    const previousAddress = this.env.address.clone();
    this.env.address.module = moduleName;
    this.env.address.line = 0;
    this.env.address.indent = 1;
    this.run();
    this.env.context = previousContext;
    this.env.address = previousAddress;
    this.env.context.register(moduleName, moduleContext.createModule());
  }
  run() {
    while (true) {
      const status = this.step();
      if (status === 1)
        continue;
      else
        return status;
    }
  }
  step() {
    const lastIndex = this.env.code.get(this.env.address.module).length - 1;
    if (this.env.address.indent === 0)
      return 2;
    if (this.env.address.line > lastIndex)
      return 2;
    let line = this.currentLine;
    let act = this.env.parser.readStmt(line);
    const callerAddr = this.env.address.clone();
    if (this.env.calls.length > 0 && callerAddr.isLocatedAt(this.env.calls.at(-1).addr))
      act = this.env.calls.pop().act;
    try {
      act.execute(this.env);
    } catch (e) {
      if (e instanceof FunctionCalled)
        this.env.calls.push(new CallingAction(callerAddr, act));
      else
        throw e;
    }
    if (act instanceof End)
      return 2;
    this.env.skipToNextLine();
    let nextLine = this.currentLine;
    let kw = nextLine[2];
    while (kw === "ifs" || kw === "//") {
      act = this.env.parser.readStmt(nextLine);
      act.execute(this.env);
      this.env.skipToNextLine();
      nextLine = this.currentLine;
      kw = nextLine[2];
    }
    return 1;
  }
  get currentLine() {
    return this.env.code.get(this.env.address.module)[this.env.address.line];
  }
};
// ../ne/src/live-view/css-declaration-container.ts
class CssDeclarationContainer {
  property;
  value;
  constructor(property, value) {
    this.property = property;
    this.value = value;
  }
  get declaration() {
    return `${this.property}: ${this.value()}`;
  }
}

// ../ne/src/live-view/css-style-container.ts
class CssStyleContainer {
  declarations;
  selector;
  children = [];
  constructor(selector = "", declarations = []) {
    this.selector = selector;
    this.declarations = declarations;
  }
  addInline(property, value) {
    this.declarations.push(new CssDeclarationContainer(property, value));
  }
  get inlines() {
    return this.declarations.length === 0 ? {} : { style: this.declarations.map((d) => d.declaration).join("; ") };
  }
  addDeclaration(property, value) {
    this.addInline(property, () => value);
  }
  getDeclarationLines(indent) {
    return this.declarations.map((d) => `${"  ".repeat(indent)}${d.declaration};`).join(`
`);
  }
  addRule(selector) {
    const child = new CssStyleContainer(selector);
    this.children.push(child);
    return child;
  }
  getRules(indent) {
    if (this.selector) {
      return `${"  ".repeat(indent)}${this.selector} {
` + `${this.getDeclarationLines(indent + 1)}
` + `${this.children.map((c) => `
${c.getRules(indent + 1)}`).join("")}` + `${"  ".repeat(indent)}}
`;
    } else {
      return this.children.map((c) => c.getRules(indent)).join("");
    }
  }
}

// ../ne/src/live-view/v-node.ts
class VNode {
  tagName;
  children = [];
  content;
  attributes = {};
  styles = new CssStyleContainer;
  eventListeners = {};
  willBeRemoved = false;
  constructor({ tagName, content }) {
    this.tagName = tagName;
    this.content = content;
  }
}
var parentVNodeKey = "parentVNode";

// ../ne/src/live-view/tag-block.ts
class TagBlock extends Block {
  tagName;
  constructor(tagName, addr) {
    let parentTag;
    super(Kind.Custom, addr, (env) => {
      parentTag = env.customData.get(parentVNodeKey);
      env.customData.set(parentVNodeKey, new VNode({ tagName: this.tagName }));
      return true;
    }, (env) => {
      if (parentTag && env.customData.get(parentVNodeKey) !== parentTag) {
        parentTag.children.push(env.customData.get(parentVNodeKey));
        env.customData.set(parentVNodeKey, parentTag);
      }
      env.address.shift(-1);
      return Result.Shifted;
    });
    this.tagName = tagName;
  }
}

// ../ne/src/custom-action/root-element.ts
class RootElement {
  execute(env) {
    const rootTagBlock = new TagBlock("div", env.address);
    rootTagBlock.willEnter(env);
  }
}

// ../ne/src/custom-action/node-element.ts
class NodeElement {
  tagName;
  constructor(tagName) {
    this.tagName = tagName;
  }
  execute(env) {
    if (["script"].includes(this.tagName)) {
      throw new Error(`${this.tagName} tags are not allowed`);
    }
    const tagBlock = new TagBlock(this.tagName, env.address);
    tagBlock.willEnter(env);
  }
}

// ../ne/src/custom-action/static-text.ts
class StaticText {
  text;
  constructor(text) {
    this.text = text;
  }
  execute(env) {
    const parent = env.customData.get(parentVNodeKey);
    const text = env.evaluate(this.text)?.toString();
    parent.children.push(new VNode({ content: text }));
  }
}

// ../ne/src/custom-action/attribute.ts
class Attribute {
  name;
  value;
  constructor(name, value) {
    this.name = name;
    this.value = value;
  }
  execute(env) {
    if (this.name.toLowerCase().startsWith("on")) {
      console.error(`Event attributes are not supported: ${this.name}`);
      return;
    }
    if (["style"].includes(this.name)) {
      console.error(`style attribute is not allowed. Use ":" action instead.`);
      return;
    }
    const parent = env.customData.get(parentVNodeKey);
    const local = env.context;
    parent.attributes[this.name] = () => {
      const previousContext = env.context;
      env.context = local;
      const attr = env.evaluate(this.value);
      env.context = previousContext;
      return attr;
    };
  }
}

// ../ne/src/custom-action/css-selector.ts
class CssSelector {
  selector;
  constructor(selector) {
    this.selector = selector;
  }
  execute(env) {
    const parentVNode = env.customData.get(parentVNodeKey);
    if (parentVNode.tagName !== "style") {
      console.error("CSS selector must be used inside <style> action.");
      return;
    }
    const parentSelector = env.customData.get(parentSelectorKey) ?? env.customData.get(parentVNodeKey).styles;
    const block = new Block(Kind.Custom, env.address, () => {
      const childSelector = parentSelector.addRule(this.selector);
      env.customData.set(parentSelectorKey, childSelector);
      return true;
    }, (env) => {
      env.customData.set(parentSelectorKey, parentSelector);
      env.address.shift(-1);
      return Result.Shifted;
    });
    block.willEnter(env);
  }
}
var parentSelectorKey = "parentSelector";

// ../ne/src/custom-action/css-declaration.ts
class CssDeclaration {
  property;
  value;
  constructor(name, value) {
    this.property = name;
    this.value = value;
  }
  execute(env) {
    const parentVNode = env.customData.get(parentVNodeKey);
    const local = env.context;
    const value = () => {
      const previousContext = env.context;
      env.context = local;
      const v = env.evaluate(this.value);
      env.context = previousContext;
      return v;
    };
    if (parentVNode.tagName === "style") {
      const parentSelector = env.customData.get(parentSelectorKey);
      parentSelector.addDeclaration(this.property, value());
    } else {
      parentVNode.styles.addInline(this.property, value);
    }
  }
}

// ../ne/src/custom-action/on.ts
class On {
  eventName;
  listener;
  staticEventValue;
  dynamicEventValue;
  constructor(eventName, listener, staticEventValue, dynamicEventValue) {
    this.eventName = eventName;
    this.listener = listener;
    this.staticEventValue = staticEventValue;
    this.dynamicEventValue = dynamicEventValue;
  }
  execute(env) {
    const parent = env.customData.get(parentVNodeKey);
    const staticEventValue = env.evaluate(this.staticEventValue);
    const local = env.context;
    parent.eventListeners["on" + this.eventName] = () => {
      const previousParent = env.customData.get(parentVNodeKey);
      env.customData.set(parentVNodeKey, parent);
      const previousContext = env.context;
      env.context = local;
      const listener = env.evaluate(this.listener);
      if (typeof listener !== "function") {
        console.error(`Listener is not a function for event: ${this.eventName}`);
        return;
      }
      const dynamicEventValue = env.evaluate(this.dynamicEventValue);
      env.context = previousContext;
      listener(staticEventValue, dynamicEventValue);
      env.customData.set(parentVNodeKey, previousParent);
    };
  }
}

// ../ne/src/custom-action/dynamic-text.ts
class DynamicText {
  value;
  constructor(value) {
    this.value = value;
  }
  execute(env) {
    const parent = env.customData.get(parentVNodeKey);
    const local = env.context;
    parent.children.push(new VNode({
      content: () => {
        const previousContext = env.context;
        env.context = local;
        const text = env.evaluate(this.value);
        env.context = previousContext;
        return text;
      }
    }));
  }
}

// ../ne/src/custom-action/value.ts
class Value {
  ref;
  id;
  constructor(ref, id) {
    this.ref = ref;
    this.id = id;
  }
  execute(env) {
    const root = document.getElementById("ne-viewer")?.shadowRoot;
    const elem = root?.getElementById(this.id);
    let value = null;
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

// ../ne/src/custom-action/remove.ts
class Remove {
  execute(env) {
    const parent = env.customData.get(parentVNodeKey);
    parent.willBeRemoved = true;
  }
}

// ../ne/src/custom-action/clear.ts
class Clear {
  execute(env) {
    const parent = env.customData.get(parentVNodeKey);
    parent.children.splice(0, parent.children.length);
  }
}

// ../ne/src/live-view/run-code.ts
function runCode(code) {
  const runtime = new Runtime(code);
  runtime.defineAction("html", () => {
    return new RootElement;
  });
  runtime.defineAction("<>", (stmt) => {
    const tagName = stmt[indexes_exports.Statement.FirstArg];
    return new NodeElement(tagName);
  });
  runtime.defineAction("txt", (stmt, exprParser) => {
    const text = exprParser.readExpr(stmt[indexes_exports.Statement.FirstArg]);
    return new StaticText(text);
  });
  runtime.defineAction("dtxt", (stmt, exprParser) => {
    const text = exprParser.readExpr(stmt[indexes_exports.Statement.FirstArg]);
    return new DynamicText(text);
  });
  runtime.defineAction("at", (stmt, exprParser) => {
    const name = stmt[indexes_exports.Statement.FirstArg];
    const value = exprParser.readExpr(stmt[indexes_exports.Statement.FirstArg + 1]);
    return new Attribute(name, value);
  });
  runtime.defineAction("{}", (stmt) => {
    const selector = stmt[indexes_exports.Statement.FirstArg];
    return new CssSelector(selector);
  });
  runtime.defineAction(":", (stmt, exprParser) => {
    const name = stmt[indexes_exports.Statement.FirstArg];
    const value = exprParser.readExpr(stmt[indexes_exports.Statement.FirstArg + 1]);
    return new CssDeclaration(name, value);
  });
  runtime.defineAction("on", (stmt, exprParser) => {
    const eventName = exprParser.readExpr(stmt[indexes_exports.Statement.FirstArg]);
    const listener = exprParser.readRef(stmt[indexes_exports.Statement.FirstArg + 1]);
    const staticEventValue = exprParser.readExpr(stmt[indexes_exports.Statement.FirstArg + 2]);
    const dynamicEventValue = exprParser.readExpr(stmt[indexes_exports.Statement.FirstArg + 3]);
    return new On(eventName, listener, staticEventValue, dynamicEventValue);
  });
  runtime.defineAction("value", (stmt, exprParser) => {
    const ref = exprParser.readRef(stmt[indexes_exports.Statement.FirstArg]);
    const id = exprParser.readExpr(stmt[indexes_exports.Statement.FirstArg + 1]);
    return new Value(ref, id);
  });
  runtime.defineAction("remove", () => {
    return new Remove;
  });
  runtime.defineAction("clear", () => {
    return new Clear;
  });
  runtime.env.context.register("code", JSON.parse(code));
  runtime.run();
  return runtime.env.customData.get(parentVNodeKey);
}
// ../../node_modules/.bun/preact@11.3.0/node_modules/preact/dist/preact.mjs
var n;
var t;
var r;
var i;
var f;
var u;
var o;
var e;
var l;
var c;
var a;
var s;
var h = Symbol.for("pv");
var p = {};
var y = [];
var v = /^m(i|n|o|s|text|space)$/;
var w = Array.isArray;
var d = y.slice;
var _ = Object.assign;
function g(n) {
  n && n.parentNode && n.remove();
}
function k(n, t, r) {
  var i, f, u, o = {}, e = arguments.length;
  for (u in t)
    u == "key" ? i = t[u] : u == "ref" && typeof n != "function" ? f = t[u] : o[u] = t[u];
  return e > 2 && (o.children = e > 3 ? d.call(arguments, 2) : r), m(n, o, i, f, null);
}
function m(r, i, f, u, o) {
  var e = { type: r, props: i, key: f, ref: u, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: h, __v: o || ++t, __i: -1, __u: 0 };
  return !o && n.vnode && n.vnode(e), e;
}
function $(n) {
  return n.children;
}
function x(n, t) {
  this.props = n, this.context = t, this.__g = 0;
}
function S(n, t) {
  if (t != null) {
    for (var r;t < n.__k.length; t++)
      if ((r = n.__k[t]) && r.__e)
        return r.__e;
    if (typeof n.type != "function" || n.props.__P)
      return null;
  }
  return n.__ && S(n.__, n.__i + 1);
}
function C(t) {
  (8 & t.__g || (t.__g |= 8, i.push(t), u++)) && f == n.debounceRendering || ((f = n.debounceRendering) || queueMicrotask)(j);
}
function j() {
  try {
    for (var t, r, e, l, c, a, s, p = 1;i.length; )
      if (n.__k && n.__k(), i.length > p && i.sort(o), t = i.shift(), p = i.length, t && 8 & t.__g && (c = t.__P) && (l = (r = t.__v).__e, a = [], s = [], (e = _({ constructor: h }, r)).__v = r.__v + 1, n.vnode && n.vnode(e), N(c, e, r, t.__n, c.namespaceURI, 32 & r.__u ? [l] : null, a, l || S(r), 32 & r.__u, s), e.__v = r.__v, e.__.__k[e.__i] = e, B(a, e, s), r.__ = r.__e = null, e.__e != l))
        for (;(e = e.__) && e.__c && !e.props.__P; )
          e.__e = null, e.__k.some(function(n) {
            return n && (e.__e = n.__e);
          });
  } finally {
    (u = i.length) && (f || queueMicrotask)(j);
  }
}
function L(n, t, r, i, f, u, o, e, l, c, a) {
  var s, h, v, d, _, g, k, b = i.__k || y;
  for (w(t) || (t = [t]), l = H(r, t, b, l, g = t.length), s = 0;s < g; s++)
    (v = r.__k[s]) != null && (h = ~v.__i && b[v.__i] || p, v.__i = s, k = N(n, v, h, f, u, o, e, l, c, a), d = v.__e, (h.ref != v.ref || 8 & h.__u) && (h.ref && E(h.ref, null, v, h), v.ref && a.push(v.ref, v.__c || d, v)), _ = _ || d, !(4 & v.__u) || v.__v && l && l == h.__e && typeof v.type == "function" ? typeof v.type == "function" && k !== undefined ? l = k : d && (l = d.nextSibling) : l = I(v, l, n, !h.__v), h.__ && (h.__ = h.__e = null), v.__u &= -21);
  return r.__e = _, l;
}
function H(n, t, r, i, f) {
  var u, o, e, l, c, a, s, p, y, v = r.length, d = v, _ = 0, g = 0, k = n.__k = Array(f);
  for (u = 0;u < f; u++)
    (o = t[u]) != null && typeof o != "boolean" && typeof o != "function" ? (typeof o != "object" || o.constructor === String ? o = k[u] = m(null, o) : w(o) ? o = k[u] = m($, { children: o }) : o.constructor === h && o.__b ? o = k[u] = m(o.type, o.props, o.key, o.ref, o.__v) : k[u] = o, l = u + _, o.__ = n, o.__b = n.__b + 1, e = null, ~(c = o.__i = A(o, r, l, d)) && (d--, (e = r[c]) && (e.__u |= 2)), e && e.__v ? (o.__u |= 16, c == l - 1 ? _-- : c == l + 1 ? _++ : c != l && (c > l ? _-- : _++, g = 1)) : (~c || (f > v ? _-- : f < v && _++), typeof o.type != "function" && (o.__u |= 4))) : k[u] = null;
  if (g) {
    for (a = [], s = [], u = 0;u < f; u++)
      if ((o = k[u]) && 16 & o.__u) {
        for (_ = 0, p = a.length;_ < p; )
          a[y = _ + p >> 1] < o.__i ? _ = y + 1 : p = y;
        a[_] = o.__i, s[u] = _ + 1;
      }
    for (_ = a.length;u--; )
      s[u] && (s[u] == _ ? _-- : k[u].__u |= 4);
  }
  if (d)
    for (u = 0;u < v; u++)
      !(e = r[u]) || 2 & e.__u || (e.__e == i && (i = S(e)), F(e, e));
  return i;
}
function I(n, t, r, i) {
  var f, u, o, e, l;
  if (typeof n.type == "function") {
    if (n.props.__P)
      return t;
    if (f = n.__k)
      for (u = 0;u < f.length; u++)
        (o = f[u]) && (o.__ = n, t = I(o, t, r, false));
    return t;
  }
  for (t && !t.parentNode && (t = S(n)) && !t.parentNode && (t = null), e = n.__e, l = t;l && l.nodeType == 8; )
    l = l.nextSibling;
  for (e != l && (!i && r.moveBefore && e.parentNode ? r.moveBefore(e, t) : r.insertBefore(e, t || null)), t = e;(t = t && t.nextSibling) && t.nodeType == 8 && !t.data.startsWith("$s"); )
    ;
  return t;
}
function A(n, t, r, i) {
  var f, { key: u, type: o } = n, e = t[r], l = e && !(2 & e.__u);
  if (e === null && u == null || l && u == e.key && o == e.type)
    return r;
  if (i > (l ? 1 : 0)) {
    for (f = r - 1;f >= 0; f--)
      if ((e = t[f]) && !(2 & e.__u) && u == e.key && o == e.type)
        return f;
    for (f = r + 1;f < t.length; f++)
      if ((e = t[f]) && !(2 & e.__u) && u == e.key && o == e.type)
        return f;
  }
  return -1;
}
function O(n, t, r) {
  r == null && (r = ""), t[0] == "-" ? n.setProperty(t, r) : n[t] = r;
}
function P(n, t, r, i, f) {
  var u, o;
  if (t == "style")
    if (typeof r == "string")
      n.style.cssText = r;
    else {
      if (typeof i == "string" && (n.style.cssText = i = ""), i)
        for (t in i)
          r && t in r || O(n.style, t);
      if (r)
        for (t in r)
          i && r[t] === i[t] || O(n.style, t, r[t]);
    }
  else if (t[0] == "o" && t[1] == "n")
    typeof r != "function" && (r = null), (n.__e || (n.__e = {}))[t] = r, r && typeof i == "function" || (o = a[t] || (a[t] = T(t)), (n.__a || (n.__a = {}))[t] = c, u = t != (t = t.replace(l, "$1")), (t = t.slice(2))[0] < "a" && (t = t.toLowerCase()), r ? n.addEventListener(t, o, u) : n.removeEventListener(t, o, u));
  else {
    if (f == "http://www.w3.org/2000/svg")
      t = t.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
    else if (t != "width" && t != "height" && t != "href" && t != "list" && t != "form" && t != "tabIndex" && t != "download" && t != "rowSpan" && t != "colSpan" && t != "role" && t != "popover" && t in n)
      try {
        return void (n[t] = r == null ? "" : r);
      } catch (n) {}
    if (typeof r == "function")
      return;
    r == null || r === false && t[4] != "-" ? n.removeAttribute(t) : n.setAttribute(t, t == "popover" && r == 1 ? "" : r);
  }
}
function T(t) {
  return function(r) {
    var i = this.__e;
    if (i) {
      if (i = i[t], r[e] == null)
        r[e] = c++;
      else if (r[e] < this.__a[t])
        return;
      return i(n.event ? n.event(r) : r);
    }
  };
}
function N(t, r, i, f, u, o, e, l, c, a) {
  var s, p, v, w, d, k, b, m, M, C, j, H, I, q, A, O, P, T, N = r.type;
  if (r.constructor !== h)
    return null;
  128 & i.__u && (c = 32 & i.__u, s = i.__c.__z) && (r.__u |= c, p = o = [], s.nodeType == 8 ? l = V(s, o) : o.push(s), l = o[0] || l), (s = n.__b) && s(r);
  n:
    if (typeof N == "function") {
      v = e.length;
      try {
        if (m = r.props, M = (s = N.prototype) && s.render, C = (s = N.contextType) && f[s.__c], j = s ? C ? C.props.value : s.__ : f, (w = i.__c) ? (r.__c = w, 2 & w.__g && (w.__g |= 1)) : (M ? r.__c = w = new N(m, j) : (r.__c = w = new x(m, j), w.constructor = N, w.render = G), C && C.sub(w), w.state || (w.state = {}), w.__n = f, w.__g |= 8, w.__h = [], w.__k = []), M && (w.__s || (w.__s = w.state), N.getDerivedStateFromProps && (w.__s == w.state && (w.__s = _({}, w.__s)), _(w.__s, N.getDerivedStateFromProps(m, w.__s)))), d = w.props, k = w.state, w.__v = r, i.__c) {
          if (m !== d && M && !N.getDerivedStateFromProps && w.componentWillReceiveProps && w.componentWillReceiveProps(m, j), r.__v == i.__v && !(8 & w.__g) || !(4 & w.__g) && w.shouldComponentUpdate && w.shouldComponentUpdate(m, w.__s, j) === false) {
            r.__v != i.__v && (w.props = m, w.state = w.__s, w.__g &= -9), r.__e = i.__e, r.__k = i.__k, r.__k.some(function(n) {
              n && (n.__ = r);
            }), y.push.apply(w.__h, w.__k), w.__k = [], w.__h.length && e.push(w), l = S(i);
            break n;
          }
          w.componentWillUpdate && w.componentWillUpdate(m, w.__s, j), M && w.componentDidUpdate && w.__h.push(function() {
            w.componentDidUpdate(d, k, b);
          });
        } else
          M && !N.getDerivedStateFromProps && w.componentWillMount && w.componentWillMount(), M && w.componentDidMount && w.__h.push(w.componentDidMount);
        w.context = j, w.props = m, w.__P = t, w.__g &= -5, H = n.__r, I = M ? 1 : 25;
        do {
          w.__g &= -9, H && H(r), s = w.render(w.props, w.state = w.__s, w.context);
        } while (8 & w.__g && --I);
        M && (y.push.apply(w.__h, w.__k), w.__k = []), w.state = w.__s, w.getChildContext && (f = _({}, f, w.getChildContext())), M && i.__c && w.getSnapshotBeforeUpdate && (b = w.getSnapshotBeforeUpdate(d, k)), q = s && s.type === $ && s.key == null ? s.props.children : s, m.__P && (s = l, u = (t = m.__P).namespaceURI, c = o = null, i.props && i.props.__P != t && (i.__k.some(function(n) {
          n && F(n, n);
        }), i.__k = null), l = i.__k && S(i, 0)), l = L(t, q, r, i, f, u, o, e, l, c, a), m.__P && (r.__e = null, l = s), r.__u &= -161, p && p.some(g), w.__h.length && e.push(w), 1 & w.__g && (w.__g &= -4);
      } catch (t) {
        if (e.length = v, r.__v = null, c || o)
          if (t && t.then) {
            if (r.__u |= 128 | c, o) {
              for (~(P = o.indexOf(l || undefined)) || (P = o.length);(T = o[P - 1]) && T.nodeType == 8; )
                P--;
              for (;P < o.length; P++)
                if (T = o[P])
                  if (o[P] = null, A) {
                    if (T == O)
                      break;
                  } else {
                    if (T.nodeType != 8)
                      break;
                    T.data.startsWith("$s") && (O = V(A = T));
                  }
            }
            if (!A) {
              for (;l && l.nodeType == 8 && l.nextSibling; )
                l = l.nextSibling;
              A = l;
            }
            (s = V(A = r.__c.__z || (r.__c.__z = A))) ? (r.__e = A, l = s) : r.__e = l, l = l && l.nextSibling;
          } else
            o && o.some(g);
        else
          r.__e = i.__e;
        r.__k || (r.__k = i.__k || []), r.__k.some(function(n) {
          n && (n.__ = r);
        }), t && t.then || z(r), (s = i.__c) && s.__v != r && ((r.__c = s).__v = r), n.__e(t, r, i);
      }
    } else
      l = r.__e = D(i.__e, r, i, f, u, o, e, c, a, t);
  return (s = n.diffed) && s(r), l;
}
function V(n, t) {
  if (n && n.nodeType == 8 && n.data.startsWith("$s"))
    for (var r = 1;n = n.nextSibling; ) {
      if (n.nodeType == 8) {
        if (n.data.startsWith("$s"))
          r++;
        else if (n.data.startsWith("/$s") && !--r)
          return n;
      }
      t && t.push(n);
    }
}
function z(n) {
  n && (n.__c && (n.__c.__g |= 4), n.__k && n.__k.some(z));
}
function B(t, r, i) {
  for (var f = 0;f < i.length; )
    E(i[f++], i[f++], i[f++]);
  n.__c && n.__c(r, t), t.some(function(r) {
    try {
      t = r.__h, r.__h = [], t.some(function(n) {
        n.call(r);
      });
    } catch (t) {
      n.__e(t, r.__v);
    }
  });
}
function D(t, r, i, f, u, o, e, l, c, a) {
  var s, h, y, w, _, k, b, m, M = i.props || p, { props: $, type: x } = r;
  if (x == "svg" ? u = "http://www.w3.org/2000/svg" : x == "math" ? u = "http://www.w3.org/1998/Math/MathML" : u || (u = "http://www.w3.org/1999/xhtml"), o) {
    for (s = 0;s < o.length; s++)
      if ((_ = o[s]) && (x ? _.localName == x : _.nodeType == 3)) {
        t = _, o[s] = null;
        break;
      }
  }
  if (!t) {
    if (m = a.ownerDocument || document, !x)
      return m.createTextNode($);
    t = m.createElementNS(u, x, $.is ? $ : a), l && (n.__m && n.__m(r, o), l = false), o = null;
  }
  if (x) {
    if (a = x == "template" && t.content || t, o = x == "textarea" && $.defaultValue != null ? null : o && d.call(a.childNodes), !l && o)
      for (M = {}, s = 0;s < t.attributes.length; s++)
        M[(_ = t.attributes[s]).name] = _.value;
    for (s in M)
      _ = M[s], s == "dangerouslySetInnerHTML" ? y = _ : s == "children" || s in $ || s == "value" && "defaultValue" in $ || s == "checked" && "defaultChecked" in $ || P(t, s, null, _, u);
    for (s in $)
      _ = $[s], s == "children" ? w = _ : s == "dangerouslySetInnerHTML" ? h = _ : s == "value" ? k = _ : s == "checked" ? b = _ : l && typeof _ != "function" || M[s] === _ || P(t, s, _, M[s], u);
    h ? (l || y && (h.__html == y.__html || h.__html == t.innerHTML) || (t.innerHTML = h.__html), r.__k = []) : (y && (t.textContent = ""), (x == "foreignObject" || u == "http://www.w3.org/1998/Math/MathML" && v.test(x)) && (u = "http://www.w3.org/1999/xhtml"), L(a, w, r, i, f, u, o, e, o ? o[0] : i.__k && S(i, 0), l, c), o && o.some(g)), l && x != "textarea" || (s = "value", x == "progress" && k == null ? t.removeAttribute(s) : k == null || k === t[s] && (x != "progress" || k) || P(t, s, k, M[s], u), s = "checked", b != null && b != t[s] && P(t, s, b, M[s], u));
  } else
    M === $ || l && t.data == $ || (t.data = $);
  return t;
}
function E(t, r, i, f) {
  try {
    typeof t == "function" ? r ? r.__x = t(r) || 1 : f && (f = f.__c || f.__e) && (r = f.__x) && (f.__x = null, typeof r == "function" ? r() : t(null)) : t.current = r;
  } catch (t) {
    n.__e(t, i);
  }
}
function F(t, r, i) {
  var f, u, o, e;
  if (n.unmount && n.unmount(t), !(f = t.ref) || f.current && f.current != t.__e || E(f, null, r, t), f = t.__c) {
    if (f.componentWillUnmount)
      try {
        f.componentWillUnmount();
      } catch (t) {
        n.__e(t, r);
      }
    f.__P = f.__n = null;
  }
  if (f = t.__k)
    for (e = 0;e < f.length; e++)
      f[e] && F(f[e], r, typeof t.type != "function" || i && !t.props.__P);
  i || ((f = t.__c) && (f = f.__z) && (u = V(f, o = [])) && (f == t.__e && o.some(g), g(u), g(f)), g(t.__e)), t.__e = t.__c = t.__ = null;
}
function G(n, t, r) {
  return this.constructor(n, r);
}
n = { __e: function(n, t, r, i) {
  for (var f, o, e;t = t.__; )
    if ((f = t.__c) && (t = f.__v) && !(1 & f.__g)) {
      f.__g |= 4;
      try {
        if ((e = (o = f.constructor) && o.getDerivedStateFromError) && f.setState(o.getDerivedStateFromError(n)), f.componentDidCatch && (f.componentDidCatch(n, i || {}), e = 1), e && 8 & f.__g)
          return void (f.__g |= 2);
      } catch (t) {
        n = t;
      }
    }
  throw u = 0, n;
} }, t = 0, r = function(n) {
  return n != null && n.constructor === h;
}, x.prototype.setState = function(n, t) {
  var r = this.__s;
  r && r != this.state || (r = this.__s = _({}, this.state)), typeof n == "function" && (n = n(_({}, r), this.props)), n && (_(r, n), this.__v && (t && this.__k.push(t), C(this)));
}, x.prototype.forceUpdate = function(n) {
  this.__v && (this.__g |= 4, n && this.__h.push(n), C(this));
}, x.prototype.render = $, i = [], u = 0, o = function(n, t) {
  return n.__v.__b - t.__v.__b;
}, e = /* @__PURE__ */ Symbol(), l = /(PointerCapture)$|Capture$/i, c = 0, a = {}, s = 0;

// ../../node_modules/.bun/preact@11.3.0/node_modules/preact/hooks/dist/hooks.mjs
var t2;
var r2;
var u2;
var o2 = Object.is;
var i2 = 0;
var f2 = [];
var c2 = [];
var e2 = n;
var a2 = e2.__r;
var v2 = e2.diffed;
var l2 = e2.__c;
var h2 = e2.unmount;
function m2(n) {
  var u = t2++;
  e2.__h && e2.__h(r2, u, i2 || n), i2 = 0;
  var o = r2.__H || (r2.__H = { __: [], __h: [] });
  return o.__[u] || (o.__[u] = {});
}
function A2(n, t) {
  var r = m2(7);
  return C2(r.__H, t) && (r.__ = n(), r.__H = t), r.__;
}
function x2(n) {
  for (var t, r = [], u = function() {
    try {
      z2(t);
    } catch (u) {
      n ? e2.__e(u, { __: (t = t.__P) && t.__v }) : (t.__c = function() {
        throw u;
      }, r.push(t));
    }
  };t = c2.shift(); )
    u();
  c2 = r;
}
function O2() {
  var n;
  do {
    for (x2(1);n = f2.shift(); ) {
      var t = n.__H;
      if (n.__P && t)
        try {
          t.__h.some(z2), t.__h.some(B2), t.__h = [];
        } catch (r) {
          t.__h = [], e2.__e(r, n.__v);
        }
    }
  } while (c2.length);
}
e2.__k = x2, e2.__r = function(n) {
  a2 && a2(n);
  var u = n.__c, o = u.__H;
  o && (r2 == u ? u.__h = [] : (o.__h.some(z2), o.__h.some(B2)), o.__h = [], o.__.some(function(n) {
    n.__N && (n.__ = n.__N), n.u = n.__N = undefined;
  })), r2 = u, t2 = 0;
}, e2.diffed = function(n) {
  v2 && v2(n);
  var t = n.__c;
  t && t.__H && (t.__H.__h.length && k2(f2.push(t)), t.__H.__.some(function(n) {
    n.u && (n.__H = n.u);
  })), r2 = null;
}, e2.__c = function(n, t) {
  t.some(function(n) {
    try {
      n.__h.some(z2), n.__h = n.__h.filter(function(n) {
        return !n.__ || B2(n);
      });
    } catch (t) {
      n.__h = [function() {
        throw t;
      }];
    }
  }), l2 && l2(n, t);
}, e2.unmount = function(n) {
  h2 && h2(n);
  var t, r, u = n.__c;
  u && u.__H && (u.__H.__.some(function(u) {
    try {
      if (u.__P && u.__c) {
        if (r === undefined) {
          for (r = n.__;r && (!r.__c || !r.__c.__P); )
            r = r.__;
          r = r && r.__c;
        }
        u.__P = r, k2(c2.push(u));
      } else
        z2(u);
    } catch (n) {
      t = n;
    }
  }), u.__H = undefined, t && e2.__e(t, u.__v));
};
var P2 = typeof requestAnimationFrame == "function";
function g2(n) {
  var t = function() {
    clearTimeout(r), P2 && cancelAnimationFrame(u), setTimeout(n);
  }, r = setTimeout(t, 35), u = P2 && requestAnimationFrame(t);
}
function k2(n) {
  n != 1 && u2 == e2.requestAnimationFrame || ((u2 = e2.requestAnimationFrame) || g2)(O2);
}
function z2(n) {
  var t = n.__c;
  typeof t == "function" && (n.__c = undefined, t());
}
function B2(n) {
  n.__c = n.__();
}
function C2(n, t) {
  return !n || n.length != t.length || t.some(function(t, r) {
    return !o2(t, n[r]);
  });
}

// ../../node_modules/.bun/@preact+signals-core@1.15.0/node_modules/@preact/signals-core/dist/signals-core.module.js
var i3 = Symbol.for("preact-signals");
function t3() {
  if (!(e3 > 1)) {
    var i, t = false;
    (function() {
      var i = c3;
      c3 = undefined;
      while (i !== undefined) {
        var t = i.S;
        if (t.v === i.v) {
          for (var n = t.t;n !== undefined; n = n.x)
            if (n.i === i.i)
              n.i = t.i;
        }
        i = i.o;
      }
    })();
    while (v3 !== undefined) {
      var n = v3;
      v3 = undefined;
      h3++;
      while (n !== undefined) {
        var r = n.u;
        n.u = undefined;
        n.f &= -3;
        if (!(8 & n.f) && w2(n))
          try {
            n.c();
          } catch (n) {
            if (!t) {
              i = n;
              t = true;
            }
          }
        n = r;
      }
    }
    h3 = 0;
    e3--;
    if (t)
      throw i;
  } else
    e3--;
}
function n2(i) {
  if (e3 > 0)
    return i();
  u3 = ++s2;
  e3++;
  try {
    return i();
  } finally {
    t3();
  }
}
var r3;
var o3 = undefined;
function f3(i) {
  var t = o3, n = r3;
  o3 = undefined;
  r3 = undefined;
  try {
    return i();
  } finally {
    o3 = t;
    r3 = n;
  }
}
var v3 = undefined;
var e3 = 0;
var h3 = 0;
var s2 = 0;
var u3 = 0;
var c3 = undefined;
var a3 = 0;
function d2(i) {
  if (o3 !== undefined) {
    var t = i.n;
    if (t === undefined || t.t !== o3) {
      t = { i: 0, S: i, p: o3.s, n: undefined, t: o3, e: undefined, x: undefined, r: t };
      if (o3.s !== undefined)
        o3.s.n = t;
      o3.s = t;
      i.n = t;
      if (32 & o3.f)
        i.S(t);
      return t;
    } else if (t.i === -1) {
      t.i = 0;
      if (t.n !== undefined) {
        t.n.p = t.p;
        if (t.p !== undefined)
          t.p.n = t.n;
        t.p = o3.s;
        t.n = undefined;
        o3.s.n = t;
        o3.s = t;
      }
      return t;
    }
  }
}
function l3(i, t) {
  this.v = i;
  this.i = 0;
  this.n = undefined;
  this.t = undefined;
  this.l = 0;
  this.W = t == null ? undefined : t.watched;
  this.Z = t == null ? undefined : t.unwatched;
  this.name = t == null ? undefined : t.name;
}
l3.prototype.brand = i3;
l3.prototype.h = function() {
  return true;
};
l3.prototype.S = function(i) {
  var t = this, n = this.t;
  if (n !== i && i.e === undefined) {
    i.x = n;
    this.t = i;
    if (n !== undefined)
      n.e = i;
    else
      f3(function() {
        var i;
        (i = t.W) == null || i.call(t);
      });
  }
};
l3.prototype.U = function(i) {
  var t = this;
  if (this.t !== undefined) {
    var { e: n, x: r } = i;
    if (n !== undefined) {
      n.x = r;
      i.e = undefined;
    }
    if (r !== undefined) {
      r.e = n;
      i.x = undefined;
    }
    if (i === this.t) {
      this.t = r;
      if (r === undefined)
        f3(function() {
          var i;
          (i = t.Z) == null || i.call(t);
        });
    }
  }
};
l3.prototype.subscribe = function(i) {
  var t = this;
  return x3(function() {
    var n = t.value;
    f3(function() {
      return i(n);
    });
  }, { name: "sub" });
};
l3.prototype.valueOf = function() {
  return this.value;
};
l3.prototype.toString = function() {
  return this.value + "";
};
l3.prototype.toJSON = function() {
  return this.value;
};
l3.prototype.peek = function() {
  var i = this;
  return f3(function() {
    return i.value;
  });
};
Object.defineProperty(l3.prototype, "value", { get: function() {
  var i = d2(this);
  if (i !== undefined)
    i.i = this.i;
  return this.v;
}, set: function(i) {
  if (i !== this.v) {
    if (h3 > 100)
      throw new Error("Cycle detected");
    (function(i) {
      if (e3 !== 0 && h3 === 0) {
        if (i.l !== u3) {
          i.l = u3;
          c3 = { S: i, v: i.v, i: i.i, o: c3 };
        }
      }
    })(this);
    this.v = i;
    this.i++;
    a3++;
    e3++;
    try {
      for (var n = this.t;n !== undefined; n = n.x)
        n.t.N();
    } finally {
      t3();
    }
  }
} });
function y2(i, t) {
  return new l3(i, t);
}
function w2(i) {
  for (var t = i.s;t !== undefined; t = t.n)
    if (t.S.i !== t.i || !t.S.h() || t.S.i !== t.i)
      return true;
  return false;
}
function b(i) {
  for (var t = i.s;t !== undefined; t = t.n) {
    var n = t.S.n;
    if (n !== undefined)
      t.r = n;
    t.S.n = t;
    t.i = -1;
    if (t.n === undefined) {
      i.s = t;
      break;
    }
  }
}
function _2(i) {
  var t = i.s, n = undefined;
  while (t !== undefined) {
    var r = t.p;
    if (t.i === -1) {
      t.S.U(t);
      if (r !== undefined)
        r.n = t.n;
      if (t.n !== undefined)
        t.n.p = r;
    } else
      n = t;
    t.S.n = t.r;
    if (t.r !== undefined)
      t.r = undefined;
    t = r;
  }
  i.s = n;
}
function j2(i, t) {
  l3.call(this, undefined, t);
  this.x = i;
  this.s = undefined;
  this.g = a3 - 1;
  this.f = 4;
}
j2.prototype = new l3;
j2.prototype.h = function() {
  this.f &= -3;
  if (1 & this.f)
    return false;
  if ((36 & this.f) == 32)
    return true;
  this.f &= -5;
  if (this.g === a3)
    return true;
  this.g = a3;
  this.f |= 1;
  if (this.i > 0 && !w2(this)) {
    this.f &= -2;
    return true;
  }
  var i = o3;
  try {
    b(this);
    o3 = this;
    var t = this.x();
    if (16 & this.f || this.v !== t || this.i === 0) {
      this.v = t;
      this.f &= -17;
      this.i++;
    }
  } catch (i) {
    this.v = i;
    this.f |= 16;
    this.i++;
  }
  o3 = i;
  _2(this);
  this.f &= -2;
  return true;
};
j2.prototype.S = function(i) {
  if (this.t === undefined) {
    this.f |= 36;
    for (var t = this.s;t !== undefined; t = t.n)
      t.S.S(t);
  }
  l3.prototype.S.call(this, i);
};
j2.prototype.U = function(i) {
  if (this.t !== undefined) {
    l3.prototype.U.call(this, i);
    if (this.t === undefined) {
      this.f &= -33;
      for (var t = this.s;t !== undefined; t = t.n)
        t.S.U(t);
    }
  }
};
j2.prototype.N = function() {
  if (!(2 & this.f)) {
    this.f |= 6;
    for (var i = this.t;i !== undefined; i = i.x)
      i.t.N();
  }
};
Object.defineProperty(j2.prototype, "value", { get: function() {
  if (1 & this.f)
    throw new Error("Cycle detected");
  var i = d2(this);
  this.h();
  if (i !== undefined)
    i.i = this.i;
  if (16 & this.f)
    throw this.v;
  return this.v;
} });
function p2(i, t) {
  return new j2(i, t);
}
function O3(i) {
  var n = i.j;
  i.j = undefined;
  if (typeof n == "function") {
    e3++;
    var r = o3;
    o3 = undefined;
    try {
      n();
    } catch (t) {
      i.x = undefined;
      i.f &= -2;
      i.f |= 8;
      m3(i);
      throw t;
    } finally {
      o3 = r;
      t3();
    }
  }
}
function m3(i) {
  for (var t = i.s;t !== undefined; t = t.n)
    t.S.U(t);
  i.s = undefined;
  O3(i);
}
function g3(i) {
  if (o3 !== this)
    throw new Error("Out-of-order effect");
  _2(this);
  o3 = i;
  this.f &= -2;
  try {
    if (8 & this.f)
      m3(this);
  } finally {
    t3();
  }
}
function S2(i, t) {
  this.x = i;
  this.j = undefined;
  this.s = undefined;
  this.u = undefined;
  this.f = 32;
  this.name = t == null ? undefined : t.name;
  if (r3)
    r3.push(this);
}
S2.prototype.c = function() {
  var i = this.S();
  try {
    if (8 & this.f)
      return;
    if (this.x === undefined)
      return;
    var t = this.x();
    if (typeof t == "function")
      this.j = t;
  } finally {
    i();
  }
};
S2.prototype.S = function() {
  if (1 & this.f)
    throw new Error("Cycle detected");
  this.f |= 1;
  this.f &= -9;
  O3(this);
  b(this);
  e3++;
  var i = o3;
  o3 = this;
  return g3.bind(this, i);
};
S2.prototype.N = function() {
  if (!(2 & this.f)) {
    this.f |= 2;
    this.u = v3;
    v3 = this;
  }
};
S2.prototype.d = function() {
  this.x = undefined;
  this.f |= 8;
  if (!(1 & this.f))
    m3(this);
};
S2.prototype.dispose = function() {
  this.d();
};
function x3(i, t) {
  var n = new S2(i, t);
  try {
    n.c();
  } catch (i) {
    n.d();
    throw i;
  }
  var r = n.d.bind(n);
  r[Symbol.dispose] = r;
  return r;
}

// ../../node_modules/.bun/@preact+signals@2.12.0+b8eede5186c4219a/node_modules/@preact/signals/dist/signals.module.js
var m4;
var y4;
var _4;
var b2 = typeof window != "undefined" && !!window.__PREACT_SIGNALS_DEVTOOLS__;
var w3 = [];
x3(function() {
  m4 = this.N;
})();
function k3(n2, i) {
  n[n2] = i.bind(null, n[n2] || function() {});
}
function A3(n2) {
  if (_4) {
    var i = _4;
    _4 = undefined;
    i();
  }
  _4 = n2 && n2.S();
}
function q(n2) {
  var i = this, r2 = n2.data, t = useSignal(r2);
  t.name = "ReactiveDom";
  t.value = r2;
  var e = A2(function() {
    var n2 = i, r2 = i.__v;
    while (r2 = r2.__)
      if (r2.__c) {
        r2.__c.__$f |= 4;
        break;
      }
    var f = p2(function() {
      var n2 = t.value.value;
      return n2 === 0 ? 0 : n2 === true ? "" : n2 || "";
    }), e = p2(function() {
      return !Array.isArray(f.value) && !r(f.value);
    }), u = x3(function() {
      this.N = C3;
      if (e.value) {
        var i = f.value;
        if (n2.__v && n2.__v.__e && n2.__v.__e.nodeType === 3)
          n2.__v.__e.data = i;
      }
    }), a = i.__$u.d;
    i.__$u.d = function() {
      u();
      a.call(this);
    };
    return [e, f];
  }, []), u = e[0], a = e[1];
  return u.value ? a.peek() : a.value;
}
q.displayName = "ReactiveTextNode";
Object.defineProperties(l3.prototype, { constructor: { configurable: true, value: k($, null).constructor }, type: { configurable: true, value: q }, props: { configurable: true, get: function() {
  var n2 = this;
  return { data: { get value() {
    return n2.value;
  } } };
} }, __b: { configurable: true, value: 1 } });
k3("__b", function(n2, i) {
  A3();
  y4 = undefined;
  if (typeof i.type == "string") {
    var r, t = i.props;
    for (var o in t)
      if (o !== "children") {
        var f = t[o];
        if (f instanceof l3) {
          if (!r)
            i.__np = r = {};
          r[o] = f;
          t[o] = f.peek();
        }
      }
  }
  n2(i);
});
k3("__r", function(n2, r) {
  n2(r);
  if (r.type !== $) {
    A3();
    var t, o = r.__c;
    if (o) {
      o.__$f &= -2;
      if ((t = o.__$u) === undefined)
        o.__$u = t = function(n2, i) {
          var r;
          x3(function() {
            r = this;
          }, { name: i });
          r.c = n2;
          return r;
        }(function(n2) {
          return function() {
            var i;
            if (b2)
              (i = this.y) == null || i.call(this);
            n2.__$f |= 1;
            n2.setState({});
          };
        }(o), typeof r.type == "function" ? r.type.displayName || r.type.name : "");
    }
    y4 = o;
    A3(t);
  }
});
k3("__e", function(n2, i, r, t) {
  A3();
  y4 = undefined;
  n2(i, r, t);
});
k3("diffed", function(n2, i) {
  A3();
  y4 = undefined;
  var r;
  if (typeof i.type == "string" && (r = i.__e)) {
    var { __np: t, props: o } = i, f = r.U;
    if (f)
      for (var e in f) {
        var u = f[e];
        if (!(u === undefined || t && (e in t))) {
          u.d();
          f[e] = undefined;
        }
      }
    if (t) {
      if (!f) {
        f = {};
        r.U = f;
      }
      for (var a in t) {
        var c = f[a], v = t[a];
        if (c === undefined) {
          c = S3(r, a, v, o);
          f[a] = c;
        } else
          c.o(v, o);
      }
    }
  }
  n2(i);
});
function S3(n2, i, r, t) {
  var o = i in n2 && n2.ownerSVGElement === undefined, f = y2(r);
  return { o: function(n2, i) {
    f.value = n2;
    t = i;
  }, d: x3(function() {
    this.N = C3;
    var r = f.value.value;
    if (t[i] !== r) {
      t[i] = r;
      if (o)
        n2[i] = r;
      else if (r != null && (r !== false || i[4] === "-"))
        n2.setAttribute(i, r);
      else
        n2.removeAttribute(i);
    }
  }) };
}
k3("unmount", function(n2, i) {
  if (typeof i.type == "string") {
    var r = i.__e;
    if (r) {
      var t = r.U;
      if (t) {
        r.U = undefined;
        for (var o in t) {
          var f = t[o];
          if (f)
            f.d();
        }
      }
    }
    var e = i.__np;
    if (e) {
      var u = i.props;
      for (var a in e)
        u[a] = e[a];
    }
    i.__np = undefined;
  } else {
    var c = i.__c;
    if (c) {
      c.__$f |= 8;
      var v = c.__$u;
      if (v) {
        c.__$u = undefined;
        v.d();
      }
      var s = c.__$m;
      if (s) {
        c.__$m = undefined;
        var l;
        while (l = s.pop())
          if (l[Symbol.dispose])
            l[Symbol.dispose]();
      }
    }
  }
  n2(i);
});
k3("__k", function(n2) {
  return f3(n2);
});
k3("__h", function(n2, i, r, t) {
  if (t < 3)
    i.__$f |= 2;
  n2(i, r, t);
});
x.prototype.shouldComponentUpdate = function(n2, i) {
  if (this.__R)
    return true;
  var r = this.__$u, t = r && r.s !== undefined;
  for (var o in i)
    return true;
  if (this.__f || typeof this.u == "boolean" && this.u === true) {
    var f = 2 & this.__$f;
    if (!(t || f || 4 & this.__$f))
      return true;
    if (1 & this.__$f)
      return true;
  } else {
    if (!(t || 4 & this.__$f))
      return true;
    if (3 & this.__$f)
      return true;
  }
  for (var e in n2)
    if (e !== "__source" && n2[e] !== this.props[e])
      return true;
  for (var u in this.props)
    if (!(u in n2))
      return true;
  return false;
};
function useSignal(n2, i) {
  return A2(function() {
    return y2(n2, i);
  }, []);
}
var F2 = function(n2) {
  queueMicrotask(function() {
    queueMicrotask(n2);
  });
};
function j3() {
  n2(function() {
    var n2;
    while (n2 = w3.shift())
      m4.call(n2);
  });
}
function C3() {
  if (w3.push(this) === 1)
    (n.requestAnimationFrame || F2)(j3);
}

// ../ne/src/live-view/event-signal.ts
var eventSignal = y2(0);
// src/worker.ts
onmessage = (event) => {
  const code = event.data.code;
  runCode(code);
  postMessage({ result: true });
};
