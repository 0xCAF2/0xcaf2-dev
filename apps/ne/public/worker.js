// node_modules/calcium-js/dist/rolldown-runtime-D3KUYPsf.mjs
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

// node_modules/calcium-js/dist/src-D6pdSdrj.mjs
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
var calledByUser = Symbol("callByUser");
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
// src/live-view/css-declaration-container.ts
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

// src/live-view/css-style-container.ts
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

// src/live-view/v-node.ts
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

// src/live-view/tag-block.ts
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

// src/custom-action/root-element.ts
class RootElement {
  execute(env) {
    const rootTagBlock = new TagBlock("div", env.address);
    rootTagBlock.willEnter(env);
  }
}

// src/custom-action/node-element.ts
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

// src/custom-action/static-text.ts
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

// src/custom-action/attribute.ts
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

// src/custom-action/css-selector.ts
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

// src/custom-action/css-declaration.ts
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

// src/custom-action/on.ts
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

// src/custom-action/dynamic-text.ts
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

// src/custom-action/value.ts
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

// src/custom-action/remove.ts
class Remove {
  execute(env) {
    const parent = env.customData.get(parentVNodeKey);
    parent.willBeRemoved = true;
  }
}

// src/custom-action/clear.ts
class Clear {
  execute(env) {
    const parent = env.customData.get(parentVNodeKey);
    parent.children.splice(0, parent.children.length);
  }
}

// src/live-view/run-code.ts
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

// src/worker/worker.ts
onmessage = (event) => {
  const code = event.data.code;
  runCode(code);
  postMessage({ result: true });
};
