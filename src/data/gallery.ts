export type GalleryPhoto = {
  src: string;
  alt: string;
};

export const walkGallery: GalleryPhoto[] = [
  { src: "/images/curated/paris-highlights.webp", alt: "The Eiffel Tower and the Seine in Paris" },
  { src: "/images/curated/canal-saint-martin.webp", alt: "A leafy footbridge over Canal Saint-Martin" },
  { src: "/images/curated/montmartre-sacre-coeur.webp", alt: "Sacré-Cœur from Square Marcel-Bleustein-Blanchet" },
  { src: "/images/curated/louvre-palace.webp", alt: "The Louvre’s historic Cour Carrée" },
  { src: "/images/curated/villette-rotonde.webp", alt: "The Rotonde at the Bassin de la Villette" },
  { src: "/images/curated/place-des-vosges.webp", alt: "The fountain and gardens of Place des Vosges" },
];

export const guidePortraits: GalleryPhoto[] = [
  { src: "/images/guide/guide-column.jpg", alt: "Tour guide portrait beside a historic Paris column" },
  { src: "/images/guide/guide-smile.jpg", alt: "Tour guide smiling in a Paris square" },
  { src: "/images/guide/guide-seated.jpg", alt: "Tour guide seated in a Paris garden" },
];
