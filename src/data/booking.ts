export function getPrimaryBookingUrl(tourSlug?: string) {
  return tourSlug ? `/contact?tour=${encodeURIComponent(tourSlug)}` : "/contact?booking=1";
}
