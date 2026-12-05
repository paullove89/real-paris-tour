import { BookingCTA } from "@/components/BookingCTA";
import { GuideSpotlight } from "@/components/GuideSpotlight";
import { Hero } from "@/components/Hero";
import { PhotoGallery } from "@/components/PhotoGallery";
import { Testimonials } from "@/components/Testimonials";
import { StoryLinks } from "@/components/StoryLinks";
import { TourCard } from "@/components/TourCard";
import Link from "next/link";
import { tours } from "@/data/tours";

export default function Home() {
  const programHeadline = "Pick your Paris";
  const featuredTours = ["bike-highlights-paris", "the-real-paris-tour", "montmartre-walking-tour", "custom-paris-tour"]
    .flatMap((slug) => tours.filter((tour) => tour.slug === slug));

  return (
    <>
      <Hero />
      <StoryLinks />
      <section className="py-10 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-label text-[11px] uppercase text-zinc-500">Tours in the works</p>
              <h2 className="mt-2 text-4xl uppercase sm:text-5xl leading-none text-zinc-900">{programHeadline}</h2>
            </div>
            <p className="max-w-xl text-lg text-zinc-700">
              Get your bearings on two wheels, spend a morning in one neighbourhood, or tell us what you’d like to see.
            </p>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
            {featuredTours.map((tour) => (
              <TourCard key={tour.slug} tour={tour} />
            ))}
          </div>
          <Link href="/tours" className="font-label mt-8 inline-flex rounded-full bg-zinc-900 px-5 py-3 text-sm uppercase text-white transition hover:bg-zinc-700">Explore all tours</Link>
        </div>
      </section>
      <PhotoGallery />
      <GuideSpotlight />
      <Testimonials />
      <BookingCTA />
    </>
  );
}
