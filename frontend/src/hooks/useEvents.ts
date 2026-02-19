import { useStrapiData } from "./useStrapiData";
import { events as fallbackEvents } from "../data/events";
import { strapiMediaUrl } from "../services/api";
import type { ChurchEvent } from "../types";

function transformEvents(raw: unknown): ChurchEvent[] {
  if (!Array.isArray(raw)) return fallbackEvents;

  return raw.map((item: Record<string, unknown>) => ({
    id: (item.slug as string) || "",
    name: (item.name as string) || "",
    date: (item.date as string) || "",
    time: (item.time as string) || "",
    location: (item.location as string) || "",
    description: (item.description as string) || "",
    image: item.image ? strapiMediaUrl(item.image as { url: string }) : "",
    tagline: (item.tagline as string) || "",
    category: (item.category as string) || "",
  }));
}

export function useEvents() {
  return useStrapiData<ChurchEvent[]>(
    "/church-events",
    fallbackEvents,
    { "populate": "*", "sort": "date:asc" },
    transformEvents
  );
}
