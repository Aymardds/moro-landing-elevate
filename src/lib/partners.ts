import type { Partner } from "@/lib/supabase";
import { isSafeNavigationUrl } from "@/lib/url-validator";

export type PartnerSeed = Omit<Partner, "id" | "created_at" | "updated_at">;

export const DEFAULT_PARTNERS: PartnerSeed[] = [
    {
        name: "Days for Girls",
        logo_url: "/partners/days-for-girls.jpg",
        website_url: "",
        height_class: "h-16",
        display_order: 1,
        is_active: true,
    },
    {
        name: "MIPSE",
        logo_url: "/partners/mipse.jpg",
        website_url: "",
        height_class: "h-16",
        display_order: 2,
        is_active: true,
    },
    {
        name: "ONG Jeunes Espoir",
        logo_url: "/partners/ong-jeunes-espoir.jpg",
        website_url: "",
        height_class: "h-16",
        display_order: 3,
        is_active: true,
    },
    {
        name: "CDPAO",
        logo_url: "/partners/cdpao.png",
        website_url: "",
        height_class: "h-16",
        display_order: 4,
        is_active: true,
    },
    {
        name: "AERSP",
        logo_url: "/partners/aersp.jpg",
        website_url: "",
        height_class: "h-16",
        display_order: 5,
        is_active: true,
    },
    {
        name: "Impose",
        logo_url: "/partners/impose.png",
        website_url: "",
        height_class: "h-9",
        display_order: 6,
        is_active: true,
    },
    {
        name: "Allo Finance - Cabinet d'expert-comptable",
        logo_url: "/partners/logo-Allo-Finance-2.png",
        website_url: "",
        height_class: "h-10",
        display_order: 7,
        is_active: true,
    },
];

export const PARTNER_HEIGHT_OPTIONS = [
    { value: "h-9", label: "Petite (36px)", className: "h-9 w-auto" },
    { value: "h-10", label: "Compacte (40px)", className: "h-10 w-auto" },
    { value: "h-12", label: "Moyenne (48px)", className: "h-12 w-auto" },
    { value: "h-16", label: "Standard (64px)", className: "h-16 w-auto" },
    { value: "h-20", label: "Grande (80px)", className: "h-20 w-auto" },
] as const;

const PARTNER_HEIGHT_MAP: Record<string, string> = Object.fromEntries(
    PARTNER_HEIGHT_OPTIONS.map((opt) => [opt.value, opt.className])
);

/**
 * Returns a static Tailwind height/width class pair for partner logos.
 */
export function getPartnerHeightClass(heightClass?: string): string {
    if (!heightClass) return "h-16 w-auto";
    return PARTNER_HEIGHT_MAP[heightClass] ?? "h-16 w-auto";
}

/**
 * Checks whether a partner logo URL or relative path is safe to render.
 */
export function isValidPartnerLogoUrl(url: string): boolean {
    const trimmed = url.trim();
    if (!trimmed || !isSafeNavigationUrl(trimmed)) return false;
    if (trimmed.startsWith("/")) return true;
    try {
        const parsed = new URL(trimmed);
        return parsed.protocol === "https:" || parsed.protocol === "http:";
    } catch {
        return false;
    }
}

/**
 * Validates an optional external website URL for a partner.
 */
export function normalizePartnerWebsiteUrl(url: string): string | null {
    const trimmed = url.trim();
    if (!trimmed) return "";
    if (!isSafeNavigationUrl(trimmed)) return null;
    try {
        const parsed = new URL(trimmed);
        if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
            return null;
        }
        return parsed.toString();
    } catch {
        return null;
    }
}
