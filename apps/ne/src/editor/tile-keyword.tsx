import * as Ca from "calcium-js";

export function TileKeyword(props: { stmt: Ca.Statement }) {
  const { stmt } = props;
  const keyword = stmt[Ca.Index.Statement.Keyword];

  return (
    <div class="tile-keyword">
      <span>{keyword}</span>
    </div>
  );
}
