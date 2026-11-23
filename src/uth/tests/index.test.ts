import { test } from "vite-plus/test"
import { uth } from "../src/index.ts"

test("uth", () => {
  uth({
    components: ["tests/test-component.html"],
    targetHtml: "tests/test-index.html",
  })
})
