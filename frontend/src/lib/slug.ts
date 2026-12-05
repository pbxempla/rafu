/** "Dupattas & stoles" -> "dupattas-stoles" */
export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, " ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
export const collectionHref = (label: string) => `/collections/${slugify(label)}`;
