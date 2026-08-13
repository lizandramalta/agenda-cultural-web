import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { HttpResponse, http } from "msw";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";
import { EventDetailsPage } from "../../src/pages/event-details/EventDetailsPage";
import { EventsPage } from "../../src/pages/events/EventsPage";
import { server } from "../mocks/server";

const apiUrl = "*/discovery/v2/events.json";
const detailsUrl = "*/discovery/v2/events/:eventId.json";

describe("fluxo de eventos com MSW", () => {
  it("carrega e exibe a listagem retornada pela API", async () => {
    server.use(
      http.get(apiUrl, () =>
        HttpResponse.json(discoveryResponse([externalEvent()])),
      ),
    );

    renderRoute("/events");

    expect(
      screen.getByRole("status", { name: "Carregando eventos" }),
    ).toBeInTheDocument();
    expect(
      await screen.findByText("Festival Cultural Integrado"),
    ).toBeInTheDocument();
    expect(screen.getByText("15 AGO · 20:30")).toBeInTheDocument();
  });

  it("busca eventos e envia o texto normalizado para a API", async () => {
    const receivedKeywords: Array<string | null> = [];
    server.use(
      http.get(apiUrl, ({ request }) => {
        const keyword = new URL(request.url).searchParams.get("keyword");
        receivedKeywords.push(keyword);

        return HttpResponse.json(
          discoveryResponse(
            keyword === "jazz" ? [externalEvent({ name: "Noite de Jazz" })] : [],
          ),
        );
      }),
    );
    const user = userEvent.setup();

    renderRoute("/events");
    await screen.findByText("Nenhum evento encontrado");
    await user.type(screen.getByRole("searchbox", { name: /pesquisar/i }), "  jazz  ");

    expect(await screen.findByText("Noite de Jazz")).toBeInTheDocument();
    expect(receivedKeywords).toContain("jazz");
  });

  it("aplica categoria e localização como filtros da requisição", async () => {
    let filteredRequest: URL | undefined;
    server.use(
      http.get(apiUrl, ({ request }) => {
        const url = new URL(request.url);
        if (url.searchParams.has("classificationName")) filteredRequest = url;
        return HttpResponse.json(discoveryResponse([]));
      }),
    );
    const user = userEvent.setup();

    renderRoute("/events");
    await screen.findByText("Nenhum evento encontrado");
    await user.click(screen.getByRole("button", { name: "Selecionar estado" }));
    await user.click(screen.getByRole("option", { name: "São Paulo" }));
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Selecionar cidade" })).toBeEnabled(),
    );
    await user.click(screen.getByRole("button", { name: "Selecionar cidade" }));
    await user.click(screen.getByRole("option", { name: "Campinas" }));
    await user.click(screen.getByText("Filtrar eventos"));
    await user.click(screen.getByRole("button", { name: "Música" }));
    await user.click(screen.getByRole("button", { name: "Aplicar filtros" }));

    await waitFor(() => expect(filteredRequest).toBeDefined());
    expect(filteredRequest?.searchParams.get("stateCode")).toBe("SP");
    expect(filteredRequest?.searchParams.get("city")).toBe("Campinas");
    expect(filteredRequest?.searchParams.getAll("classificationName")).toContain(
      "jazz",
    );
  });

  it("navega do card para os detalhes e carrega o evento", async () => {
    server.use(
      http.get(apiUrl, () =>
        HttpResponse.json(discoveryResponse([externalEvent()])),
      ),
      http.get(detailsUrl, ({ params }) =>
        HttpResponse.json(
          externalEvent({
            id: String(params.eventId),
            name: "Detalhes do Festival",
          }),
        ),
      ),
    );
    const user = userEvent.setup();
    const router = renderRoute("/events");

    await user.click(await screen.findByRole("link", { name: /ver detalhes/i }));

    expect(router.state.location.pathname).toBe("/events/event-1");
    expect(
      await screen.findByRole("heading", { name: "Detalhes do Festival" }),
    ).toBeInTheDocument();
  });

  it("exibe uma mensagem quando o servidor falha", async () => {
    server.use(
      http.get(apiUrl, () =>
        HttpResponse.json({ message: "Internal Server Error" }, { status: 500 }),
      ),
    );

    renderRoute("/events");

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Não foi possível carregar os eventos",
    );
  });

  it("exibe evento não encontrado quando a API retorna 404", async () => {
    server.use(
      http.get(detailsUrl, () =>
        HttpResponse.json({ message: "Not found" }, { status: 404 }),
      ),
    );

    renderRoute("/events/inexistente");

    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent("Não foi possível carregar o evento");
    expect(alert).toHaveTextContent("O evento solicitado não foi encontrado");
  });
});

function renderRoute(initialEntry: string) {
  const router = createMemoryRouter(
    [
      { path: "/events", Component: EventsPage },
      { path: "/events/:eventId", Component: EventDetailsPage },
    ],
    { initialEntries: [initialEntry] },
  );
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: 0 } },
  });

  render(
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  );

  return router;
}

function discoveryResponse(events: ReturnType<typeof externalEvent>[]) {
  return {
    _embedded: { events },
    page: {
      size: 18,
      totalElements: events.length,
      totalPages: 1,
      number: 0,
    },
  };
}

function externalEvent(overrides: Record<string, unknown> = {}) {
  return {
    id: "event-1",
    name: "Festival Cultural Integrado",
    url: "https://example.com/event-1",
    images: [
      {
        ratio: "16_9",
        url: "https://example.com/event.jpg",
        width: 1024,
        height: 576,
        fallback: false,
      },
    ],
    dates: {
      start: { localDate: "2026-08-15", localTime: "20:30:00" },
      timezone: "America/Sao_Paulo",
      status: { code: "onsale" },
      spanMultipleDays: false,
    },
    classifications: [
      {
        primary: true,
        genre: { id: "jazz", name: "Jazz" },
      },
    ],
    _embedded: {
      venues: [
        {
          name: "Centro Cultural",
          address: { line1: "Rua das Artes, 10" },
          city: { name: "São Paulo" },
          state: { name: "São Paulo", stateCode: "SP" },
          country: { name: "Brasil", countryCode: "BR" },
        },
      ],
    },
    ...overrides,
  };
}
