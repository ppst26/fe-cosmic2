// Browser-local mock, scoped to the member and provider/category.
export function readFavorites(key: string): Record<string, boolean> {
  const stored = localStorage.getItem(key);
  if (!stored) return {};
  const data = JSON.parse(stored);
  return Object.fromEntries(Object.entries(data).filter((pair): pair is [string, boolean] => typeof pair[1] === "boolean"));
}

export function saveFavorites(key: string, values: Record<string, boolean>) {
  localStorage.setItem(key, JSON.stringify(values));
}
