import { useState, useEffect, useRef } from "react";

const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY || "";
const CHANNEL_ID = "UChS0PgHCe9IaskluH_kfXEw";
const PAGE_SIZE = 12;

export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  date: string;
  description: string;
  videoId: string;
  thumbnail: string;
  thumbnailHigh: string;
}

interface YouTubeSnippet {
  title: string;
  description: string;
  publishedAt: string;
  thumbnails: {
    high?: { url: string };
    medium?: { url: string };
    default?: { url: string };
  };
  resourceId?: { videoId: string };
}

interface YouTubeItem {
  snippet: YouTubeSnippet;
}

interface YouTubeResponse {
  items?: YouTubeItem[];
  nextPageToken?: string;
  error?: { message: string };
}

function mapItem(item: YouTubeItem): MusicTrack | null {
  const title = item.snippet.title;
  if (title === "Private video" || title === "Deleted video") return null;
  const thumbs = item.snippet.thumbnails;
  return {
    id: item.snippet.resourceId?.videoId || title,
    title,
    artist: "Apostle Isaiah Mbuga",
    date: item.snippet.publishedAt,
    description: item.snippet.description.slice(0, 200),
    videoId: item.snippet.resourceId?.videoId || "",
    thumbnail:
      thumbs.medium?.url || thumbs.high?.url || thumbs.default?.url || "",
    thumbnailHigh:
      thumbs.high?.url || thumbs.medium?.url || thumbs.default?.url || "",
  };
}

export function useYouTubeMusic() {
  const [tracks, setTracks] = useState<MusicTrack[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const done = useRef(false);

  useEffect(() => {
    let cancelled = false;

    async function fetchAll() {
      try {
        const channelRes = await fetch(
          `https://www.googleapis.com/youtube/v3/channels?part=contentDetails&id=${CHANNEL_ID}&key=${API_KEY}`
        );
        const channelData = await channelRes.json();
        if (channelData.error) throw new Error(channelData.error.message);

        const uploadsId =
          channelData.items?.[0]?.contentDetails?.relatedPlaylists?.uploads;
        if (!uploadsId) throw new Error("Could not find uploads playlist");

        let token: string | null = null;
        let all: MusicTrack[] = [];

        // Fetch first batch
        const firstUrl = `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&playlistId=${uploadsId}&maxResults=${PAGE_SIZE}&key=${API_KEY}`;
        const firstRes = await fetch(firstUrl);
        const firstData: YouTubeResponse = await firstRes.json();
        if (firstData.error) throw new Error(firstData.error.message);
        if (cancelled) return;

        const firstBatch = (firstData.items || [])
          .map(mapItem)
          .filter(Boolean) as MusicTrack[];
        all = firstBatch;
        token = firstData.nextPageToken || null;

        setTracks([...all]);
        setLoading(false);

        // Load remaining in background
        while (token && !cancelled) {
          try {
            const url = `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&playlistId=${uploadsId}&maxResults=${PAGE_SIZE}&pageToken=${token}&key=${API_KEY}`;
            const res = await fetch(url);
            const data: YouTubeResponse = await res.json();
            if (data.error) break;

            const batch = (data.items || [])
              .map(mapItem)
              .filter(Boolean) as MusicTrack[];
            all = [...all, ...batch];
            token = data.nextPageToken || null;
            setTracks([...all]);
          } catch {
            break;
          }
        }

        done.current = true;
      } catch (err) {
        if (cancelled) return;
        console.warn("YouTube Music API error:", err);
        setError("Could not load music. Please try again later.");
        setLoading(false);
      }
    }

    fetchAll();
    return () => {
      cancelled = true;
    };
  }, []);

  return { tracks, loading, error };
}
