"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { getPrimaryBookingUrl } from "@/data/booking";
import { getTourBySlug } from "@/data/tours";

export function TourEnquiry() {
  const params = useSearchParams();
  const tour = getTourBySlug(params.get("tour") ?? "");
  return (
    <Link href={getPrimaryBookingUrl(tour?.slug)} className="mt-5 inline-flex min-h-11 items-center rounded-full bg-zinc-900 px-5 py-2.5 font-semibold text-white hover:bg-zinc-700">
      {tour ? `Book ${tour.title}` : "Browse tours"}
    </Link>
  );
}
