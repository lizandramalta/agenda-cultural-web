import { describe, expect, it } from "vitest";
import { PriceUtils } from "../../src/shared/lib/price";

describe("PriceUtils", () => {
  it("formata preços em real brasileiro por padrão", () => {
    expect(PriceUtils.formatPriceToDisplay(1234.5)).toBe("R$ 1.234,50");
    expect(PriceUtils.formatPriceToDisplay(0)).toBe("R$ 0,00");
  });

  it("permite informar outra moeda e localidade", () => {
    expect(PriceUtils.formatPriceToDisplay(19.9, "USD", "en-US")).toBe(
      "$19.90",
    );
  });

  it("rejeita valores numéricos inválidos", () => {
    expect(() => PriceUtils.formatPriceToDisplay(Number.NaN)).toThrow(
      RangeError,
    );
    expect(() => PriceUtils.formatPriceToDisplay(Infinity)).toThrow(
      "Invalid price",
    );
  });
});
