import type { Signal } from "@preact/signals";
import { TileView } from "./tile-view";

export function TextEditor(props: { code: Signal<string> }) {
  const { code } = props;

  return (
    <>
      <textarea
        id="ne-text-editor"
        style={{
          width: "calc(100% - 16px)",
          minHeight: "400px",
          margin: "8px",
          fontFamily: "Consolas, 'Courier New', monospace",
          backgroundColor: "#111",
          color: "#fff",
          border: "1px solid #00caf2",
          borderRadius: "4px",
        }}
        onInput={(e) => {
          code.value = e.currentTarget.value || "";
        }}
        value={code.value}
      ></textarea>
      <TileView code={code}></TileView>
    </>
  );
}
