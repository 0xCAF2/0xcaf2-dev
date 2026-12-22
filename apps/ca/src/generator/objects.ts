import { generator as g } from "./generator";
import { Keyword as k } from "calcium-js";

g.forBlock["objects_create_empty"] = () => {
  return [JSON.stringify([k.Expression.ObjectLiteral, []]), 0];
};
