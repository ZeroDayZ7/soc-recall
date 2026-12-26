export function resolveRelatedEntries(item, entryById) {
  if (!Array.isArray(item.relatedIds)) return [];

  return item.relatedIds
    .map((relatedId) => entryById.get(relatedId))
    .filter((entry) => entry && entry.item !== item);
}
