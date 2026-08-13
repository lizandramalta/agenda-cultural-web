import { describe, expect, it } from "vitest";
import { mapEventDTOToEventData } from "../../src/features/events/model/event.mapper";
import { EventCategory, EventSituation } from "../../src/features/events/model/event.types";
import type { TicketmasterEventDTO } from "../../src/features/events/model/event-dto.types";

describe("mapEventDTOToEventData", () => {
  it("converte um evento externo completo para o modelo interno", () => {
    const event: TicketmasterEventDTO = {
      id: "event-42",
      name: "Festival de Jazz",
      url: "https://example.com/events/42",
      images: [
        image("small.jpg", 640, "16_9"),
        image("portrait.jpg", 500, "3_2"),
        image("large.jpg", 1280, "16_9"),
      ],
      dates: {
        start: { localDate: "2026-09-12", localTime: "20:30:00" },
        end: { localDate: "2026-09-12", localTime: "23:00:00" },
        timezone: "America/Sao_Paulo",
        status: { code: "onsale" },
        spanMultipleDays: false,
      },
      classifications: [classification("Jazz")],
      _embedded: {
        venues: [
          {
            name: "Auditório Central",
            address: { line1: "Rua das Artes, 10" },
            city: { name: "São Paulo" },
            state: { name: "São Paulo", stateCode: "SP" },
            country: { name: "Brasil", countryCode: "BR" },
            postalCode: "01000-000",
            location: { latitude: "-23.5505", longitude: "-46.6333" },
          },
        ],
      },
    };

    expect(mapEventDTOToEventData(event)).toEqual({
      id: "event-42",
      name: "Festival de Jazz",
      category: EventCategory.MUSIC,
      image: "large.jpg",
      imageSrcSet: "small.jpg 640w, large.jpg 1280w",
      startDate: "2026-09-12",
      startTime: "20:30:00",
      endDate: "2026-09-12",
      endTime: "23:00:00",
      timezone: "America/Sao_Paulo",
      situation: EventSituation.OnSale,
      link: "https://example.com/events/42",
      address: {
        establishmentName: "Auditório Central",
        address: "Rua das Artes, 10",
        city: "São Paulo",
        state: "São Paulo",
        country: "Brasil",
        cep: "01000-000",
        latitude: -23.5505,
        longitude: -46.6333,
      },
    });
  });

  it("aceita dados opcionais ausentes e ignora coordenadas inválidas", () => {
    const event: TicketmasterEventDTO = {
      id: "minimal",
      name: "Evento mínimo",
      url: "https://example.com/minimal",
      images: [],
      _embedded: {
        venues: [{ location: { latitude: "inválida", longitude: "" } }],
      },
    };

    expect(mapEventDTOToEventData(event)).toMatchObject({
      category: EventCategory.OTHER,
      image: undefined,
      imageSrcSet: undefined,
      situation: undefined,
      address: { latitude: undefined, longitude: undefined },
    });
  });
});

function image(url: string, width: number, ratio: string) {
  return { url, width, ratio, height: 360, fallback: false };
}

function classification(name: string) {
  return {
    primary: true,
    genre: { id: name.toLowerCase(), name },
  };
}
