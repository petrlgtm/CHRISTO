import { useStrapiSingle } from "./useStrapiData";

export interface SiteSettings {
  address: string;
  phone: string;
  email: string;
  officeHours: string;
  facebookUrl: string;
  youtubeUrl: string;
  instagramUrl: string;
  buildingFundRaised: number;
  buildingFundGoal: number;
}

export const fallbackSiteSettings: SiteSettings = {
  address: "Mabirizi Complex Level 5, Kampala Road, Kampala Uganda",
  phone: "+256 39 2177825",
  email: "info@christsheart.org",
  officeHours: "Mon\u2013Fri: 8am\u20135pm | Sat: 9am\u20131pm",
  facebookUrl: "https://www.facebook.com/christsheart",
  youtubeUrl: "https://www.youtube.com/@christshearttv",
  instagramUrl: "https://www.instagram.com/christsheartministries",
  buildingFundRaised: 340000000,
  buildingFundGoal: 500000000,
};

function transformSiteSettings(raw: unknown): SiteSettings {
  if (!raw || typeof raw !== "object") return fallbackSiteSettings;
  const item = raw as Record<string, unknown>;

  return {
    address: (item.address as string) || fallbackSiteSettings.address,
    phone: (item.phone as string) || fallbackSiteSettings.phone,
    email: (item.email as string) || fallbackSiteSettings.email,
    officeHours: (item.officeHours as string) || fallbackSiteSettings.officeHours,
    facebookUrl: (item.facebookUrl as string) || fallbackSiteSettings.facebookUrl,
    youtubeUrl: (item.youtubeUrl as string) || fallbackSiteSettings.youtubeUrl,
    instagramUrl: (item.instagramUrl as string) || fallbackSiteSettings.instagramUrl,
    buildingFundRaised: Number(item.buildingFundRaised) || fallbackSiteSettings.buildingFundRaised,
    buildingFundGoal: Number(item.buildingFundGoal) || fallbackSiteSettings.buildingFundGoal,
  };
}

export function useSiteSettings() {
  return useStrapiSingle<SiteSettings>(
    "/site-settings",
    fallbackSiteSettings,
    { "populate": "*" },
    transformSiteSettings
  );
}
