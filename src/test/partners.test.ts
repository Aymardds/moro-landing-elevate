import { describe, it, expect } from "vitest";
import {
  DEFAULT_PARTNERS,
  getPartnerHeightClass,
  isValidPartnerLogoUrl,
  normalizePartnerWebsiteUrl,
} from "@/lib/partners";

describe("partners helpers", () => {
  it("provides the 7 default partners in order", () => {
    expect(DEFAULT_PARTNERS).toHaveLength(7);
    expect(DEFAULT_PARTNERS[0].name).toBe("Days for Girls");
    expect(DEFAULT_PARTNERS[6].logo_url).toBe("/partners/logo-Allo-Finance-2.png");
  });

  it("resolves known height classes and falls back safely", () => {
    expect(getPartnerHeightClass("h-9")).toBe("h-9 w-auto");
    expect(getPartnerHeightClass("h-10")).toBe("h-10 w-auto");
    expect(getPartnerHeightClass("h-20")).toBe("h-20 w-auto");
    expect(getPartnerHeightClass("unknown-class")).toBe("h-16 w-auto");
    expect(getPartnerHeightClass(undefined)).toBe("h-16 w-auto");
  });

  it("validates partner logo URLs and rejects unsafe schemes", () => {
    expect(isValidPartnerLogoUrl("/partners/mipse.jpg")).toBe(true);
    expect(isValidPartnerLogoUrl("https://cdn.example.com/logo.png")).toBe(true);
    expect(isValidPartnerLogoUrl("http://cdn.example.com/logo.png")).toBe(true);
    expect(isValidPartnerLogoUrl("javascript:alert(1)")).toBe(false);
    expect(isValidPartnerLogoUrl("data:image/svg+xml,<svg></svg>")).toBe(false);
    expect(isValidPartnerLogoUrl("")).toBe(false);
  });

  it("normalizes optional partner website URLs safely", () => {
    expect(normalizePartnerWebsiteUrl("")).toBe("");
    expect(normalizePartnerWebsiteUrl("  https://moro-apps.net  ")).toBe("https://moro-apps.net/");
    expect(normalizePartnerWebsiteUrl("javascript:alert(1)")).toBeNull();
    expect(normalizePartnerWebsiteUrl("not-a-url")).toBeNull();
  });
});
