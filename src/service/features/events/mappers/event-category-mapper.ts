import { EventCategory } from "../../../../@types";
import { categoryTerms } from "../constants/event-category.constants";
import type { TicketmasterClassification } from "../types/event-dto.types";

export function mapEventCategory(
  classifications?: TicketmasterClassification[],
): EventCategory {
  const classification =
    classifications?.find((item) => item.primary) ?? classifications?.[0];

  if (!classification) {
    return EventCategory.OTHER;
  }

  const values = [
    classification.subGenre?.name,
    classification.genre?.name,
    classification.segment?.name,
  ]
    .map(normalizeClassification)
    .filter(Boolean);

  for (const category of Object.values(EventCategory)) {
    const terms = categoryTerms[category];
    const matched = values.some((value) =>
      terms.some((term) => {
        const normalizedTerm = normalizeClassification(term);

        return value === normalizedTerm || value.includes(normalizedTerm);
      }),
    );

    if (matched) {
      return category;
    }
  }

  return EventCategory.OTHER;
}

function normalizeClassification(value?: string) {
  return (
    value
      ?.normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/&/g, " ")
      .replace(/[^a-zA-Z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase() ?? ""
  );
}
