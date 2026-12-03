import type {Destination} from '../types';

export function categoryLabel(category: string) {
  return category.charAt(0).toUpperCase() + category.slice(1);
}

export function catalogueCategories(destinations: readonly Pick<Destination, 'categories'>[]) {
  const counts = new Map<string, number>();
  for (const destination of destinations) {
    for (const category of new Set(destination.categories)) {
      counts.set(category, (counts.get(category) ?? 0) + 1);
    }
  }
  return [...counts]
    .filter(([, count]) => count < destinations.length)
    .map(([category]) => category)
    .sort((a, b) => a.localeCompare(b, 'id'));
}

type CatalogueFilters = {query: string; category: string; hidden: boolean};
type CatalogueDestination = Pick<Destination, 'name' | 'region' | 'description' | 'story' | 'categories' | 'hidden_gem'>;

export function filterCatalogue<T extends CatalogueDestination>(destinations: readonly T[], filters: CatalogueFilters) {
  const {category, hidden} = filters;
  const term = filters.query.trim().toLowerCase();

  return destinations.filter(destination =>
    (!category || destination.categories.includes(category)) &&
    (!hidden || destination.hidden_gem) &&
    (!term || `${destination.name} ${destination.region} ${destination.description} ${destination.story}`.toLowerCase().includes(term))
  );
}
