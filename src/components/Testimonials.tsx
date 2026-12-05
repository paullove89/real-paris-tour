const feedbackPrinciples = [
  {
    title: "Tell us how it went",
    copy: "Tell us what you loved and what we could have done better. We want to hear both.",
  },
  {
    title: "Fix what went wrong",
    copy: "An unclear meeting point or a rushed route is worth fixing. We listen to guests and guides before deciding what needs to change.",
  },
  {
    title: "No chasing stars",
    copy: "We don’t tie shifts or bonuses to five-star reviews. A guide’s attention belongs with the people in front of them.",
  },
];

export function Testimonials() {
  return (
    <section className="bg-[linear-gradient(180deg,_#f3ead4_0%,_#d7c4e0_100%)] py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="font-label text-[11px] uppercase text-zinc-500">Your experience matters</p>
        <h2 className="mt-2 text-4xl uppercase sm:text-5xl leading-none text-zinc-900">Feedback helps us improve</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {feedbackPrinciples.map((item) => (
            <article key={item.title} className="rounded-[1.75rem] border-2 border-zinc-300 bg-[rgba(255,250,239,0.92)] p-5 shadow-[0_10px_24px_rgba(84,73,34,0.12)]">
              <h3 className="text-xl font-semibold text-zinc-900">{item.title}</h3>
              <p className="mt-3 text-base leading-7 text-zinc-700">{item.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
