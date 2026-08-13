import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import { EventCard } from "../../src/features/events/components/EventCard";
import {
  EventCategory,
  type EventData,
} from "../../src/features/events/model/event.types";

const event: EventData = {
  id: "festival-2026",
  name: "Festival Cultural 2026",
  category: EventCategory.MUSIC,
  image: "https://example.com/festival.jpg",
  imageSrcSet: "https://example.com/festival-small.jpg 640w",
  startDate: "2026-08-15",
  startTime: "20:30:00",
  address: {
    address: "Praça das Artes, 10",
    city: "São Paulo",
  },
};

describe("EventCard", () => {
  it("exibe as informações e o link do evento", () => {
    renderCard(event);

    expect(
      screen.getByRole("img", { name: "Festival Cultural 2026" }),
    ).toHaveAttribute("src", "https://example.com/festival.jpg");
    expect(screen.getByText("MÚSICA")).toBeInTheDocument();
    expect(screen.getByText("Festival Cultural 2026")).toBeInTheDocument();
    expect(screen.getByText("15 AGO · 20:30")).toBeInTheDocument();
    expect(
      screen.getByText("Praça das Artes, 10, São Paulo"),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /ver detalhes/i })).toHaveAttribute(
      "href",
      "/events/festival-2026",
    );
  });

  it("exibe um fallback acessível quando o evento não possui imagem", () => {
    renderCard({ ...event, image: undefined, imageSrcSet: undefined });

    expect(
      screen.getByRole("img", {
        name: "Imagem indisponível para Festival Cultural 2026",
      }),
    ).toBeInTheDocument();
    expect(screen.queryByRole("img", { name: event.name })).not.toBeInTheDocument();
  });
});

function renderCard(eventData: EventData) {
  return render(
    <MemoryRouter>
      <EventCard eventData={eventData} />
    </MemoryRouter>,
  );
}
