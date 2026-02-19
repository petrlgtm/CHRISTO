import { useStrapiData } from "./useStrapiData";
import { strapiMediaUrl } from "../services/api";

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  author: string;
  category: string;
  excerpt: string;
  image: string;
  readTime: string;
}

// Fallback data — extracted from the current inline Blog.tsx data
export const fallbackBlogPosts: BlogPost[] = [
  {
    id: "apostolic-generation",
    title: "Raising an Apostolic Generation",
    date: "Feb 12, 2026",
    author: "Apostle Isaiah Mbuga",
    category: "Teaching",
    excerpt: "The mandate of Christ\u2019s Heart is clear: to raise a generation that operates in the full power and authority of the apostolic office.",
    image: "",
    readTime: "5 min read",
  },
  {
    id: "marriage-flair-recap",
    title: "Marriage Flair 2026",
    date: "Feb 22, 2026",
    author: "CHMI Editorial",
    category: "Events",
    excerpt: "Hundreds gathered for an unforgettable celebration of love, covenant, and God's design for marriage at Marriage Flair 2026.",
    image: "",
    readTime: "4 min read",
  },
  {
    id: "prayer-that-moves-mountains",
    title: "Prayer That Moves Mountains",
    date: "Jan 28, 2026",
    author: "Rev. Deborah Mbuga",
    category: "Prayer",
    excerpt: "True prayer is not a wish list \u2014 it is a weapon of war. It is the language of the Kingdom and the currency of heaven.",
    image: "",
    readTime: "6 min read",
  },
  {
    id: "branches-across-nations",
    title: "From Mukono to the Nations",
    date: "Jan 15, 2026",
    author: "CHMI Editorial",
    category: "Ministry",
    excerpt: "From a small gathering in Mukono in 2007 to over 40 branches across the globe, the story of Christ\u2019s Heart is a testament to God\u2019s faithfulness.",
    image: "",
    readTime: "7 min read",
  },
  {
    id: "discipleship-why-it-matters",
    title: "Why Discipleship Is the Backbone",
    date: "Jan 5, 2026",
    author: "Apostle Isaiah Mbuga",
    category: "Teaching",
    excerpt: "Discipleship is not an optional program \u2014 it is the heartbeat of every believer's journey.",
    image: "",
    readTime: "5 min read",
  },
  {
    id: "youth-apostolic-fire",
    title: "Young, Anointed, and Apostolic",
    date: "Dec 22, 2025",
    author: "CHMI Youth Ministry",
    category: "Youth",
    excerpt: "The youth of Christ\u2019s Heart are not the church of tomorrow \u2014 they are the church of today.",
    image: "",
    readTime: "4 min read",
  },
];

function transformBlogPosts(raw: unknown): BlogPost[] {
  if (!Array.isArray(raw)) return fallbackBlogPosts;

  return raw.map((item: Record<string, unknown>) => ({
    id: (item.slug as string) || "",
    title: (item.title as string) || "",
    date: (item.date as string) || "",
    author: (item.author as string) || "",
    category: (item.category as string) || "",
    excerpt: (item.excerpt as string) || "",
    image: item.image ? strapiMediaUrl(item.image as { url: string }) : "",
    readTime: (item.readTime as string) || "",
  }));
}

export function useBlogPosts() {
  return useStrapiData<BlogPost[]>(
    "/blog-posts",
    fallbackBlogPosts,
    { "populate": "*", "sort": "date:desc" },
    transformBlogPosts
  );
}
