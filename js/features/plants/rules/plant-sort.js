/** Returns a new array of plants ordered by name; the input is left untouched. */
export function sortPlantsByName(plants, direction = 'asc') {
  const sign = direction === 'desc' ? -1 : 1;
  return [...plants].sort((a, b) => sign * a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }));
}
