import { openDB } from "idb";

const pasteButton = document.getElementById("paste-button")!;
const dbName = "cl";

type Item = {
  id?: number;
  content: string;
};

const db = await openDB<Item>(dbName, 1, {
  upgrade(db) {
    if (!db.objectStoreNames.contains("items")) {
      db.createObjectStore("items", { keyPath: "id", autoIncrement: true });
    }
  },
});

pasteButton.addEventListener("click", async () => {
  try {
    const text = await navigator.clipboard.readText();
    await db.add("items", { content: text });
  } catch (err) {
    console.error("Failed to read clipboard contents: ", err);
  }
});
