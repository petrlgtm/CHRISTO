import { useStrapiSingle } from "./useStrapiData";
import { strapiMediaUrl } from "../services/api";

export interface AboutPageData {
  vision: string;
  mission: string;
  coreValues: { title: string; description: string }[];
  timeline: { year: string; text: string }[];
  galleryImages: string[];
}

export const fallbackAboutPage: AboutPageData = {
  vision:
    "Raising an Apostolic Generation that walks in divine authority, power, and purpose, impacting nations through the tangible manifestation of God\u2019s power.",
  mission:
    "To seek and save all who are lost in sin, building the Body of Christ through transformative worship, teaching, and community outreach across Uganda and the world.",
  coreValues: [
    { title: "Apostolic Fire", description: "We walk in the fire of apostolic authority and the power of the Holy Spirit." },
    { title: "Love & Grace", description: "Every person who walks through our doors is met with the unconditional love of Christ." },
    { title: "Community", description: "We are a family \u2014 connected, accountable, and committed to one another\u2019s growth." },
    { title: "Global Impact", description: "From Uganda to the nations, we are called to make disciples of all the earth." },
  ],
  timeline: [
    { year: "2007", text: "Ministry founded in Mukono by Apostle Isaiah & Rev. Deborah Mbuga" },
    { year: "2010", text: "First satellite branches established" },
    { year: "2014", text: "Expanded across Uganda, youth & community outreach focus" },
    { year: "2018", text: "International expansion begins (Kenya, Tanzania, South Sudan)" },
    { year: "2022", text: "Continued growth with community impact programs" },
    { year: "2025", text: "Plans for new worship center" },
  ],
  galleryImages: [],
};

function transformAboutPage(raw: unknown): AboutPageData {
  if (!raw || typeof raw !== "object") return fallbackAboutPage;
  const item = raw as Record<string, unknown>;

  return {
    vision: (item.vision as string) || fallbackAboutPage.vision,
    mission: (item.mission as string) || fallbackAboutPage.mission,
    coreValues: Array.isArray(item.coreValues)
      ? item.coreValues.map((cv: Record<string, unknown>) => ({
          title: (cv.title as string) || "",
          description: (cv.description as string) || "",
        }))
      : fallbackAboutPage.coreValues,
    timeline: Array.isArray(item.timeline)
      ? item.timeline.map((t: Record<string, unknown>) => ({
          year: (t.year as string) || "",
          text: (t.text as string) || "",
        }))
      : fallbackAboutPage.timeline,
    galleryImages: Array.isArray(item.galleryImages)
      ? item.galleryImages.map((img: Record<string, unknown>) =>
          strapiMediaUrl(img as { url: string })
        )
      : fallbackAboutPage.galleryImages,
  };
}

export function useAboutPage() {
  return useStrapiSingle<AboutPageData>(
    "/about-page",
    fallbackAboutPage,
    { "populate": "deep" },
    transformAboutPage
  );
}
