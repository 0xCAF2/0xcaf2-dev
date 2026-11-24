import { test } from "vite-plus/test";
import { uth } from "../src/index.ts";

test("uth", () => {
  uth({
    components: ["tests/project-card.html"],
    targetHtml: "tests/test-index.html",
  });
});
