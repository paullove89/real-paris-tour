"use client";

import { useSearchParams } from "next/navigation";
import { getTourBySlug } from "@/data/tours";

export function TourEnquiry() {
  const params = useSearchParams();
  const tour = getTourBySlug(params.get("tour") ?? "");
  const subject = tour ? `Tour enquiry: ${tour.title}` : "Tour enquiry";
  const body = [
    "Hello Real Paris Tours,",
    "",
    tour ? `I'm interested in ${tour.title}.` : "I'm interested in a tour.",
    ...(tour?.departureTime ? [`Departure: ${tour.departureTime} Paris local time.`] : []),
    "Preferred date(s): ",
    "Number of guests: ",
    ...(tour?.format === "custom" ? ["Interests and must-sees: ", "Time available: ", "Budget: ", "Preferred start and finish: ", "Access needs: "] : []),
    "Questions: ",
  ].join("\n");

  return (
    <div className="mt-8 rounded-2xl border border-zinc-200 bg-white p-6">
      <h2 className="text-xl font-semibold text-zinc-900">{tour ? `Enquire about ${tour.title}` : "Tour enquiries"}</h2>
      {tour?.format === "custom" ? (
        <p className="mt-2 text-zinc-700">Tell us your interests, time available, budget and any access needs. We will suggest what is practical for your group.</p>
      ) : null}
      <p className="mt-2 text-zinc-700">Tell us your preferred dates and the number of guests. We will confirm availability, final prices and arrangements directly.</p>
      {tour?.departureTime ? <p className="mt-2 text-zinc-700">Departure: {tour.departureTime} Paris local time, on selected operating dates.</p> : null}
      <p className="mt-2 text-zinc-700">Online booking is not yet available. Sending an enquiry does not reserve places or take payment.</p>
      <a href={`mailto:info@realparis.tours?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`} className="mt-4 inline-flex rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-700">Email your enquiry</a>
    </div>
  );
}
