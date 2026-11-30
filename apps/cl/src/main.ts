const pasteButton = document.getElementById("paste-button")!;
const dbName = "cl";

import { ScDb } from "sc";

const db = new ScDb();

pasteButton.addEventListener("click", async () => {
  try {
    const text = await navigator.clipboard.readText();
    console.log(text);
    console.log(db.init()); // todo: remove this line
  } catch (err) {
    console.error("Failed to read clipboard contents: ", err);
  }
});
