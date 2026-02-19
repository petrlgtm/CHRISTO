import { useStrapiData } from "./useStrapiData";
import { branches as fallbackBranches } from "../data/branches";
import { strapiMediaUrl } from "../services/api";
import type { Branch } from "../types";

function transformBranches(raw: unknown): Branch[] {
  if (!Array.isArray(raw)) return fallbackBranches;

  return raw.map((item: Record<string, unknown>) => ({
    id: (item.slug as string) || "",
    name: (item.name as string) || "",
    address: (item.address as string) || "",
    phone: (item.phone as string) || "",
    email: (item.email as string) || "",
    city: (item.city as string) || "",
    lat: (item.lat as number) || 0,
    lng: (item.lng as number) || 0,
    pastors: Array.isArray(item.pastors)
      ? item.pastors.map((p: Record<string, unknown>) => ({
          name: (p.name as string) || "",
          role: (p.role as string) || "Pastor",
          image: p.image ? strapiMediaUrl(p.image as { url: string }) : null,
        }))
      : [],
    testimonials: Array.isArray(item.testimonials)
      ? item.testimonials.map((t: Record<string, unknown>) => ({
          name: (t.name as string) || "",
          text: (t.text as string) || "",
        }))
      : [],
    images: Array.isArray(item.images)
      ? item.images.map((img: Record<string, unknown>) => strapiMediaUrl(img as { url: string }))
      : [],
    services: (item.services as string) || "",
  }));
}

export function useBranches() {
  return useStrapiData<Branch[]>(
    "/branches",
    fallbackBranches,
    { "populate": "*", "pagination[pageSize]": "100" },
    transformBranches
  );
}
