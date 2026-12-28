import { type Signal } from "@preact/signals";
import * as Ca from "calcium-js";
import { TileLine } from "./tile-line";

let counter = 0;

export function TileView(props: { code: Signal<string> }) {
  const { code } = props;
  const lines = JSON.parse(code.value) as Ca.Statement[];

  return (
    <div class="tile-view">
      {lines.map((stmt) => {
        return <TileLine stmt={stmt} keyNum={counter++}></TileLine>;
      })}
    </div>
  );
}
