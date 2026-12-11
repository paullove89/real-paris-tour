import type { Tour } from "./tours";

export const pilotWalkSlug = "the-real-paris-tour";

export function getPrimaryBookingUrl(tourSlug?: string) {
  return tourSlug ? `/book/${encodeURIComponent(tourSlug)}/` : "/tours/";
}

export type BookingTour = {
  slug: string;
  title: string;
  duration: string;
  summary?: string;
  privateTour: boolean;
  priceCents: number | null;
};

export function getBookingTour(tour: Tour): BookingTour {
  return {
    slug: tour.slug,
    title: tour.title,
    duration: tour.duration,
    summary: tour.summary,
    privateTour: tour.format === "custom",
    priceCents: tour.priceEur !== null ? Math.round(tour.priceEur * 100) : tour.slug === pilotWalkSlug ? 3500 : null,
  };
}
