import { z } from "zod";

export const categorySchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  label: z.string().optional(),
  parent: z.string().optional(),
  supersedes: z.array(z.string()).optional(),
});
export type CategoryDefinition = z.infer<typeof categorySchema>;

// A parent never implies its children; a child always implies its parent.
export const expandCategorySelection = (selected: string[], definitions: CategoryDefinition[]) => [...new Set([
  ...selected,
  ...definitions.filter((category) => category.parent && selected.includes(category.id)).map((category) => category.parent!),
])];

export const derivePoiCategories = (
  types: Array<{ id: string }>,
  mappings: Record<string, string[]>,
  definitions: CategoryDefinition[],
  name: string,
) => {
  const valid = new Set(definitions.map(({ id }) => id));
  const categories = [...new Set(types.flatMap(({ id }) => mappings[id] ?? []))]
    .filter((id) => valid.has(id));
  if (categories.includes("Churches & cathedrals") &&
    categories.some((id) => ["Church", "Basilica", "Cathedral"].includes(id))) {
    if (/\bbasilica\b/i.test(name) && valid.has("Basilica"))
      return [...new Set([...categories.filter((id) => id !== "Cathedral"), "Basilica"])];
    if (/\b(cathedral|cattedrale)\b/i.test(name) && valid.has("Cathedral"))
      return [...new Set([...categories, "Cathedral"])];
    if (categories.includes("Cathedral") && valid.has("Church"))
      return [...new Set([...categories.filter((id) => id !== "Cathedral"), "Church"])];
  }
  return categories;
};

export const updateCategorySelection = (
  selected: string[],
  definitions: CategoryDefinition[],
  category: CategoryDefinition,
  checked: boolean,
) => {
  if (checked) {
    return category.parent
      ? [...new Set([...selected, category.id, category.parent])]
      : [...new Set([
          ...selected,
          category.id,
          ...definitions.filter((child) => child.parent === category.id).map((child) => child.id),
        ])];
  }
  const remaining = selected.filter((id) =>
    id !== category.id && !definitions.some((child) => child.id === id && child.parent === category.id));
  return category.parent && !definitions.some((child) =>
    child.parent === category.parent && remaining.includes(child.id))
    ? remaining.filter((id) => id !== category.parent)
    : remaining;
};

