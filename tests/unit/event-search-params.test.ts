import { describe, expect, it } from "vitest";
import {
  createEventSearchParams,
  readEventSearchParams,
  updateEventSearchParams,
} from "../../src/features/events/model/event-search-params";
import { EventCategory } from "../../src/features/events/model/event.types";

describe("parâmetros de busca de eventos", () => {
  it("cria os parâmetros da URL a partir dos filtros", () => {
    const params = createEventSearchParams({
      query: "  festival  ",
      city: "São Paulo",
      stateCode: "SP",
      category: EventCategory.MUSIC,
      startDate: "2026-08-15T00:00:00Z",
      endDate: "2026-08-16T23:59:59Z",
    });

    expect(params.toString()).toBe(
      "keyword=festival&cidade=S%C3%A3o+Paulo&estado=SP&categoria=M%C3%BAsica&aPartirDe=2026-08-15T00%3A00%3A00Z&ate=2026-08-16T23%3A59%3A59Z",
    );
  });

  it("lê os filtros da URL", () => {
    const params = new URLSearchParams(
      "keyword=jazz&cidade=Recife&estado=PE&categoria=M%C3%BAsica&aPartirDe=2026-08-15&ate=2026-08-16",
    );

    expect(readEventSearchParams(params)).toEqual({
      query: "jazz",
      city: "Recife",
      stateCode: "PE",
      category: EventCategory.MUSIC,
      startDate: "2026-08-15",
      endDate: "2026-08-16",
    });
  });

  it("ignora categoria inválida e parâmetros vazios", () => {
    const params = new URLSearchParams("keyword=+++&categoria=Esporte");

    expect(readEventSearchParams(params)).toEqual({
      query: undefined,
      city: undefined,
      stateCode: undefined,
      category: undefined,
      startDate: undefined,
      endDate: undefined,
    });
  });

  it("atualiza somente os filtros informados e remove valores vazios", () => {
    const current = new URLSearchParams(
      "keyword=rock&cidade=Santos&categoria=M%C3%BAsica&utm_source=agenda",
    );
    const updated = updateEventSearchParams(current, {
      query: "",
      city: "Campinas",
    });

    expect(updated.get("keyword")).toBeNull();
    expect(updated.get("cidade")).toBe("Campinas");
    expect(updated.get("categoria")).toBe(EventCategory.MUSIC);
    expect(updated.get("utm_source")).toBe("agenda");
    expect(current.get("cidade")).toBe("Santos");
  });
});
