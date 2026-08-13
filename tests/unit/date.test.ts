import { describe, expect, it } from "vitest";
import { DateUtils } from "../../src/shared/lib/date";

describe("DateUtils", () => {
  it("formata a data para exibição em português", () => {
    expect(DateUtils.formatDateToDisplay("2026-08-05")).toBe("05 AGO");
  });

  it("formata a data para o padrão UTC esperado pelo servidor", () => {
    expect(DateUtils.formatDateToServer("2026-08-05T14:30:45.123Z")).toBe(
      "2026-08-05T14:30:45Z",
    );
  });

  it("rejeita datas inválidas", () => {
    expect(() => DateUtils.formatDateToDisplay("não é uma data")).toThrow(
      RangeError,
    );
    expect(() => DateUtils.formatDateToServer("não é uma data")).toThrow(
      "Invalid date",
    );
  });
});
