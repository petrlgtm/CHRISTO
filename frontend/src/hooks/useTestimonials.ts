import { useStrapiData } from "./useStrapiData";

export interface TestimonialItem {
  text: string;
  name: string;
  branch: string;
}

export const fallbackTestimonials: TestimonialItem[] = [
  {
    text: "Christ\u2019s Heart Ministries changed my life. The teaching is deep, the worship is powerful, and the community is genuine. I found my purpose here.",
    name: "Sarah Nakamya",
    branch: "Christ\u2019s Heart Kampala",
  },
  {
    text: "The teaching at Christ\u2019s Heart is powerful and transformative. Every service feels like a divine encounter. I\u2019ve grown more in two years here than in a decade elsewhere.",
    name: "David Ssempijja",
    branch: "Christ\u2019s Heart Mukono",
  },
  {
    text: "I found my family at Christ\u2019s Heart. The love, the support, and the genuine care from the leaders and members is unlike anything I\u2019ve experienced.",
    name: "Grace Namutebi",
    branch: "Christ\u2019s Heart Lugazi",
  },
  {
    text: "The youth camp was a turning point in my life. I discovered my calling and have been walking in purpose ever since. This ministry raises leaders.",
    name: "Peter Kiwanuka",
    branch: "Christ\u2019s Heart Jinja",
  },
  {
    text: "From the worship to the Word, everything at Christ\u2019s Heart is done with excellence and a heart for God. I\u2019m proud to call this my spiritual home.",
    name: "Rebecca Achieng",
    branch: "Christ\u2019s Heart Entebbe",
  },
];

function transformTestimonials(raw: unknown): TestimonialItem[] {
  if (!Array.isArray(raw)) return fallbackTestimonials;

  return raw.map((item: Record<string, unknown>) => ({
    text: (item.text as string) || "",
    name: (item.name as string) || "",
    branch: item.branch
      ? ((item.branch as Record<string, unknown>).name as string) || ""
      : "",
  }));
}

export function useTestimonials() {
  return useStrapiData<TestimonialItem[]>(
    "/testimonials",
    fallbackTestimonials,
    { "populate": "branch" },
    transformTestimonials
  );
}
