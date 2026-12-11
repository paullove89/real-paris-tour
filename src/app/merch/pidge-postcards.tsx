import { BrandArt } from "@/components/BrandArt";

const cards = [
  { scene: "canal", place: "Canal Saint-Martin", line: "Le croissant prend l’air.", paper: "#dfded0" },
  { scene: "square", place: "Place des Vosges", line: "Je garde le banc.", paper: "#ece0c7" },
  { scene: "river", place: "Île de la Cité", line: "Bonjour du parapet.", paper: "#e5d7eb" },
] as const;

type Scene = typeof cards[number]["scene"];

function ParisScenery({ scene }: { scene: Scene }) {
  return (
    <svg viewBox="0 0 300 180" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <g fill="none" stroke="#305135" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {scene === "canal" ? <>
          <path d="M0 64h21V29h28v36h13V38h22v24h15V21h26v47h17V44h19v22" opacity=".34" />
          <path d="M0 102h20c28-49 90-49 118 0h38M0 113h34c26-34 61-34 92 0h57M41 79l1 20m14-32 1 21m17-26v19m17-18v19m17-10v18m18-6v15" />
          <path d="M11 132h22m13 8h32m-63 13h40m39-20h20m-37 25h34m9-14h14" opacity=".66" />
          <path d="M0 173h300" strokeWidth="4" />
        </> : scene === "square" ? <>
          <path d="m6 60 17-28 18 28m1 0 21-33 20 33m0 0 23-38 19 38m0 0 23-28 20 28M6 60v63h164V60z" />
          {[12, 36, 60, 84, 108, 132, 156].map((x) => <path key={x} d={`M${x} 117v-11q6-14 12 0v11m-9-47v17m5-17v17`} opacity=".55" />)}
          <path d="M15 154c25-10 73-10 96 0-23 13-71 13-96 0Zm48-9v-24m0 0c-12 0-16 7-14 13m14-13c12 0 16 7 14 13M148 167h132" />
        </> : <>
          <circle cx="23" cy="36" r="13" fill="#f1ead8" />
          <path d="M0 112h41V42h30v70h10V46h30v66h36M41 42h30m10 4h30M46 66h20m20 3h20M76 114v-16m-51 26h132" />
          <circle cx="76" cy="85" r="8" />
          <path d="M0 137h61m-49 8h34m-30 13h45m53-15h20m-51 16h26" opacity=".65" />
          <path d="M145 164h155m-155 6h155" strokeWidth="3" />
        </>}
      </g>
    </svg>
  );
}

export function PidgePostcards() {
  return (
    <article className="mt-4 rounded-[1.5rem] border border-zinc-300 bg-[#fff9eb] p-5 sm:p-7">
      <p className="font-label text-[10px] uppercase text-amber-900">Three illustrated postcards</p>
      <h2 className="mt-1 text-2xl">Postcards from Pidge</h2>
      <p className="mt-2 text-zinc-700">Pidge writes home from three of his favourite Paris spots. Naturally, his croissant goes everywhere.</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        {cards.map(({ scene, place, line, paper }) => (
          <figure key={scene} className="min-w-0 overflow-hidden rounded-sm border border-[#d1c5a5] bg-[#f7efdb] p-2 shadow-sm">
            <div className="relative aspect-[5/3] overflow-hidden border border-[#305135]/35" style={{ backgroundColor: paper }}>
              <ParisScenery scene={scene} />
              <BrandArt art="pidge" decorative className="absolute bottom-[5%] right-[4%] h-[76%] w-[47%] object-contain" />
            </div>
            <figcaption className="flex flex-col gap-1 px-1 pb-1 pt-2 text-[#305135]">
              <span className="font-label text-[10px] font-semibold uppercase">{place}</span>
              <span lang="fr" className="font-display text-lg leading-tight">{line}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </article>
  );
}
