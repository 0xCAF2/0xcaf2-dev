import { expect, test } from "vite-plus/test";
import { ScDb } from "../src/index.ts";

test("ScDb", () => {
  const db = new ScDb();
  expect(db.init()).toBe(undefined);
});
