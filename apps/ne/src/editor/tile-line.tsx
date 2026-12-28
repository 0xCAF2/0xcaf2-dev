import * as Ca from "calcium-js";
import { TileKeyword } from "./tile-keyword";

export function TileLine(props: { stmt: Ca.Statement; keyNum: number }) {
  const { stmt, keyNum } = props;
  const indent = stmt[Ca.Index.Statement.Indent];
  const keyword = stmt[Ca.Index.Statement.Keyword];

  return (
    <div class="tile-line" key={keyNum} data-kwd={keyword}>
      {keyword === Ca.Keyword.Action.IfContainer ? (
        <div></div>
      ) : (
        <>
          {[...Array(indent - 1)].map(() => (
            <div class="tile-indent"></div>
          ))}
          <TileKeyword stmt={stmt}></TileKeyword>
        </>
      )}
    </div>
  );
}
