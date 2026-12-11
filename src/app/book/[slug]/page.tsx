import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTourBySlug, tours } from "@/data/tours";
import { TourBookingPage } from "../tour-booking-page";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return tours.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const tour = getTourBySlug((await params).slug);
  return { title: tour ? `Book ${tour.title} | Real Paris Tours` : "Book a tour", robots: { index: false, follow: false } };
}

export default async function Page({ params }: Props) {
  const tour = getTourBySlug((await params).slug);
  if (!tour) notFound();
  return <TourBookingPage tour={tour} />;
}
