import { useStrapiData } from "./useStrapiData";
import { strapiMediaUrl } from "../services/api";

export interface Resource {
  id: string;
  title: string;
  author: string;
  type: "book" | "pdf";
  description: string;
  image: string;
  year: string;
  pages: string;
}

export const fallbackResources: Resource[] = [
  {
    id: "walking-in-divine-authority",
    title: "Walking in Divine Authority",
    author: "Apostle Isaiah Mbuga",
    type: "book",
    description: "A comprehensive guide to understanding and operating in the spiritual authority given to every believer through Christ.",
    image: "",
    year: "2024",
    pages: "148 pages",
  },
  {
    id: "raising-apostolic-generation",
    title: "Raising an Apostolic Generation",
    author: "Apostle Isaiah Mbuga",
    type: "book",
    description: "The blueprint for raising a generation that walks in the fullness of the apostolic mandate.",
    image: "",
    year: "2022",
    pages: "192 pages",
  },
  {
    id: "prayer-of-the-consecrated",
    title: "The Prayer of the Consecrated",
    author: "Rev. Deborah Mbuga",
    type: "pdf",
    description: "A prayer guide for believers who desire to go deeper in their prayer life and consecration before God.",
    image: "",
    year: "2023",
    pages: "64 pages",
  },
  {
    id: "covenant-of-the-home",
    title: "Covenant of the Home",
    author: "Apostle Isaiah & Rev. Deborah Mbuga",
    type: "book",
    description: "Understanding the covenant principles that build strong, godly marriages and families.",
    image: "",
    year: "2021",
    pages: "120 pages",
  },
];

function transformResources(raw: unknown): Resource[] {
  if (!Array.isArray(raw)) return fallbackResources;

  return raw.map((item: Record<string, unknown>) => ({
    id: (item.slug as string) || "",
    title: (item.title as string) || "",
    author: (item.author as string) || "",
    type: ((item.resourceType as string) || "book") as "book" | "pdf",
    description: (item.description as string) || "",
    image: item.image ? strapiMediaUrl(item.image as { url: string }) : "",
    year: (item.year as string) || "",
    pages: (item.pages as string) || "",
  }));
}

export function useResources() {
  return useStrapiData<Resource[]>(
    "/resources",
    fallbackResources,
    { "populate": "*" },
    transformResources
  );
}
