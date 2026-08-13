import { describe, expect, it } from "vitest";
import { mapEventCategory } from "../../src/features/events/model/event-category-mapper";
import { EventCategory } from "../../src/features/events/model/event.types";

describe("mapEventCategory", () => {
  it.each([
    ["Música Clássica", EventCategory.MUSIC],
    ["Teatro Infantil", EventCategory.THEATER],
    ["Animação", EventCategory.CINEMA],
    ["Dança Contemporânea", EventCategory.DANCE],
    ["Artes Visuais", EventCategory.EXHIBITION],
    ["Feiras & Festivais", EventCategory.FAIR],
    ["Oficina", EventCategory.WORKSHOP],
    ["Evento de Autor", EventCategory.LITERATURE],
    ["Folclórico", EventCategory.POPULAR_CULTURE],
  ])("mapeia %s para %s", (externalCategory, expectedCategory) => {
    expect(mapEventCategory([classification(externalCategory)])).toBe(
      expectedCategory,
    );
  });

  it("prioriza a classificação marcada como principal", () => {
    expect(
      mapEventCategory([
        classification("Jazz", false),
        classification("Teatro", true),
      ]),
    ).toBe(EventCategory.THEATER);
  });

  it("usa Outro quando não há correspondência", () => {
    expect(mapEventCategory()).toBe(EventCategory.OTHER);
    expect(mapEventCategory([classification("Esportes")])).toBe(
      EventCategory.OTHER,
    );
  });
});

function classification(name: string, primary = true) {
  return {
    primary,
    genre: { id: name.toLowerCase(), name },
  };
}
