import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { EventsPage } from "../../src/pages/events/EventsPage";

const useEventsQueryMock = vi.hoisted(() => vi.fn());

vi.mock("../../src/pages/events/hooks", () => ({
  useEventsQuery: useEventsQueryMock,
}));

vi.mock("../../src/pages/events/sections", () => ({
  Filters: () => null,
  Header: () => null,
}));

describe("estados da página de eventos", () => {
  beforeEach(() => {
    useEventsQueryMock.mockReset();
  });

  it("exibe o estado vazio quando a busca não retorna eventos", () => {
    renderPage(queryState());

    expect(screen.getByRole("status")).toHaveTextContent(
      "Nenhum evento encontrado",
    );
    expect(screen.getByText(/outro período ou categoria/i)).toBeInTheDocument();
  });

  it("exibe o estado de erro como alerta", () => {
    renderPage(queryState({ isError: true }));

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Não foi possível carregar os eventos",
    );
    expect(screen.getByText(/tente novamente/i)).toBeInTheDocument();
  });

  it("exibe o skeleton enquanto os eventos estão carregando", () => {
    renderPage(queryState({ isPending: true }));

    expect(
      screen.getByRole("status", { name: "Carregando eventos" }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("article", { hidden: true })).toHaveLength(6);
  });
});

function renderPage(state: ReturnType<typeof queryState>) {
  useEventsQueryMock.mockReturnValue(state);

  return render(
    <MemoryRouter>
      <EventsPage />
    </MemoryRouter>,
  );
}

function queryState(overrides: Record<string, unknown> = {}) {
  return {
    data: { pages: [{ events: [] }] },
    filters: {},
    fetchNextPage: vi.fn(),
    hasNextPage: false,
    isFetchNextPageError: false,
    isFetchingNextPage: false,
    isError: false,
    isPending: false,
    ...overrides,
  };
}
