import { useStrapiData } from "./useStrapiData";
import { services as fallbackServices } from "../data/services";
import { strapiMediaUrl } from "../services/api";

// Re-use the ServiceInfo shape from the data file
type ServiceInfo = (typeof fallbackServices)[number];

function transformServices(raw: unknown): ServiceInfo[] {
  if (!Array.isArray(raw)) return fallbackServices;

  return raw.map((item: Record<string, unknown>) => ({
    id: (item.slug as string) || "",
    title: (item.title as string) || "",
    shortDesc: (item.shortDesc as string) || "",
    heroImage: item.heroImage ? strapiMediaUrl(item.heroImage as { url: string }) : "",
    description: typeof item.description === "string"
      ? item.description.split("\n\n")
      : Array.isArray(item.description)
        ? (item.description as string[])
        : [],
    schedule: Array.isArray(item.schedule)
      ? item.schedule.map((s: Record<string, unknown>) => ({
          day: (s.day as string) || "",
          time: (s.time as string) || "",
          details: (s.details as string) || "",
        }))
      : [],
    branchSchedules: Array.isArray(item.branchSchedules)
      ? item.branchSchedules.map((bs: Record<string, unknown>) => ({
          branchId: (bs.branchName as string)?.toLowerCase().replace(/\s+/g, "-") || "",
          branchName: (bs.branchName as string) || "",
          city: (bs.city as string) || "",
          times: (bs.times as string) || "",
        }))
      : [],
    cellLocations: Array.isArray(item.cellLocations)
      ? item.cellLocations.map((cl: Record<string, unknown>) => ({
          area: (cl.area as string) || "",
          city: (cl.city as string) || "",
          day: (cl.day as string) || "",
          time: (cl.time as string) || "",
          leader: (cl.leader as string) || "",
          contact: (cl.contact as string) || "",
        }))
      : undefined,
    highlights: Array.isArray(item.highlights)
      ? item.highlights.map((h: Record<string, unknown>) => ({
          title: (h.title as string) || "",
          text: (h.text as string) || "",
        }))
      : [],
    scripture: item.scripture
      ? {
          text: ((item.scripture as Record<string, unknown>).text as string) || "",
          ref: ((item.scripture as Record<string, unknown>).ref as string) || "",
        }
      : { text: "", ref: "" },
  }));
}

export function useServices() {
  return useStrapiData<ServiceInfo[]>(
    "/services",
    fallbackServices,
    { "populate": "deep" },
    transformServices
  );
}
