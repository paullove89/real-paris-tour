import mediaData from "@/data/media.json";

export type MediaAsset = (typeof mediaData)[number];
export const media: MediaAsset[] = mediaData;
export function getMediaByPath(path: string): MediaAsset | undefined {
  return media.find((asset) => asset.src === path);
}
