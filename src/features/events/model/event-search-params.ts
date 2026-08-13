import type { EventSearchFilters } from "./event-filters.types";
import { EventCategory } from "./event.types";

const parameterByFilter = {
  query: "keyword",
  city: "cidade",
  stateCode: "estado",
  category: "categoria",
  startDate: "aPartirDe",
  endDate: "ate",
} as const;

type UrlFilter = keyof typeof parameterByFilter;
type UrlFilters = Pick<EventSearchFilters, UrlFilter>;

const eventCategories = new Set<string>(Object.values(EventCategory));

export function readEventSearchParams(params: URLSearchParams): UrlFilters {
  const category = params.get(parameterByFilter.category);

  return {
    query: getOptionalParameter(params, parameterByFilter.query),
    city: getOptionalParameter(params, parameterByFilter.city),
    stateCode: getOptionalParameter(params, parameterByFilter.stateCode),
    category:
      category && eventCategories.has(category)
        ? (category as EventCategory)
        : undefined,
    startDate: getOptionalParameter(params, parameterByFilter.startDate),
    endDate: getOptionalParameter(params, parameterByFilter.endDate),
  };
}

export function createEventSearchParams(filters: UrlFilters): URLSearchParams {
  return updateEventSearchParams(new URLSearchParams(), filters);
}

export function updateEventSearchParams(
  currentParams: URLSearchParams,
  filters: Partial<UrlFilters>,
): URLSearchParams {
  const params = new URLSearchParams(currentParams);

  for (const filter of Object.keys(filters) as UrlFilter[]) {
    const parameter = parameterByFilter[filter];
    const value = filters[filter];

    if (value?.trim()) {
      params.set(parameter, value.trim());
    } else {
      params.delete(parameter);
    }
  }

  return params;
}

function getOptionalParameter(params: URLSearchParams, name: string) {
  const value = params.get(name)?.trim();
  return value || undefined;
}
