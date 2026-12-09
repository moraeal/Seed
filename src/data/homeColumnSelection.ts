import type { EditorialSeries } from "./editorialSeries";
import { canonicalHomePath, claimHomeStories } from "./homeTopics";

// A serialized article belongs to the Editorial Series homepage desk, even
// when it is not the newest chapter shown on the series card. Keep it in the
// full /columns archive; only the homepage's standalone column desk excludes it.
// Derive this at render time from the published series registry so every new
// approved chapter is protected automatically, without maintaining a slug list.
export function selectHomeStandaloneColumns<T extends { slug: string }>(
  columns: readonly T[],
  series: readonly Pick<EditorialSeries, "chapters">[],
  placedPaths: Set<string>,
  limit = 5,
): T[] {
  const seriesArticlePaths = new Set(series.flatMap((item) =>
    item.chapters.map((chapter) => canonicalHomePath(chapter.path)),
  ));
  // Place the editor's selection ahead of the December 9 edition. Later
  // publications retain their usual priority in the homepage column desk.
  const orderedColumns = [...columns];
  const editionIndex = orderedColumns.findIndex((column) => column.slug === "resident-councils-and-party-politics");
  const selectedIndex = orderedColumns.findIndex((column) => column.slug === "impeachment-and-the-constitutional-court");
  if (editionIndex >= 0 && selectedIndex > editionIndex) {
    const [selected] = orderedColumns.splice(selectedIndex, 1);
    orderedColumns.splice(editionIndex, 0, selected);
  }
  return claimHomeStories(
    orderedColumns.filter((column) =>
      !seriesArticlePaths.has(canonicalHomePath(`/columns/${column.slug}`)),
    ),
    (column) => `/columns/${column.slug}`,
    placedPaths,
    limit,
    canonicalHomePath,
  );
}
