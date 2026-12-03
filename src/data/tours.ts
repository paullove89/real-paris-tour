import localTours from "@/data/tours.json";

export type Tour = {
  publicationStatus: "published" | "hidden";
  slug: string;
  title: string;
  duration: string;
  departureTime?: string;
  format?: "bike" | "walk" | "museum" | "day-trip" | "custom";
  priceEur: number | null;
  groupSize: string;
  neighborhood: string;
  description: string;
  descriptionHtml?: string;
  summary?: string;
  highlights: string[];
  coverImage?: string;
  galleryImages?: string[];
  historicalImages?: Array<{ src: string; caption: string; context: string }>;
  onRequest?: boolean;
  durationEstimate?: boolean;
  practicalInfo?: Array<{ title: string; text: string }>;
};

// Public consumers use this filtered catalogue, including static routes and enquiries.
// Hidden records remain in the source catalogue for editing and republication.
export const tours: Tour[] = (localTours as Tour[]).filter(
  (tour) => tour.publicationStatus === "published",
);

export function getTourCount(): number {
  return tours.length;
}

export function formatTourCountLabel(count: number): string {
  const normalized = Number.isFinite(count) && count >= 0 ? Math.floor(count) : 0;
  return normalized === 1 ? "1 tour only" : `${normalized} tours only`;
}

export function formatTourPriceEur(priceEur: number | null): string {
  if (priceEur === null || !Number.isFinite(priceEur) || priceEur <= 0) {
    return "Contact for price";
  }

  return new Intl.NumberFormat("en-IE", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(priceEur);
}

export function getTourBySlug(slug: string): Tour | undefined {
  return tours.find((tour) => tour.slug === slug);
}
