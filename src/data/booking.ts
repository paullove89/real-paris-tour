export const walkingBookingPreview = true;
export const pilotWalkSlug = "the-real-paris-tour";

export function getPrimaryBookingUrl(tourSlug?: string) {
  if (walkingBookingPreview && tourSlug === pilotWalkSlug) return "/book/";
  return tourSlug ? `/contact?tour=${encodeURIComponent(tourSlug)}` : "/contact?booking=1";
}
