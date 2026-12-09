import type { Signal } from "@preact/signals";
import { initialCode } from "./initial-code";

export function TextEditor(props: { code: Signal<string> }) {
  const { code } = props;

  return (
    <div
      contentEditable
      style={{
        width: "calc(100% - 16px)",
        margin: "8px",
        whiteSpace: "pre-wrap",
        fontFamily: "Consolas, 'Courier New', monospace",
        backgroundColor: "#111",
        color: "#fff",
        border: "1px solid #00caf2",
        borderRadius: "4px",
      }}
      onInput={(e) => {
        code.value = e.currentTarget.textContent || "";
      }}
    >
      <div>{initialCode}</div>
    </div>
  );
}
