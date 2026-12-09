import { describe, expect, it } from "vitest";
import { FULL_PRICE_LABEL, PRICE_VALUE } from "@/lib/offer";

describe("Confirmed commercial terms", () => {
  it("keeps the complete exact offer without changing the tracked base price", () => {
    expect(FULL_PRICE_LABEL).toBe("R$ 19,90 à vista ou 3x de R$ 7,10, mais taxa de serviço de R$ 2,49 — total à vista R$ 22,39.");
    expect(PRICE_VALUE).toBe(19.9);
  });
});