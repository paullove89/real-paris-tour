# Real Paris Tours — logo and Pidge

## Approved reference and identity

The original full logo was recovered from the owner's [Logo design request](https://chatgpt.com/c/6b10e3f4-bf80-83ed-a974-fda19094704b) conversation. The untouched 1254 × 1254 PNG is retained at `assets/brand/original-logo.png`; `real-paris-original-master.svg` preserves its composition without the new hat.

Pidge is the original pigeon from that full logo: half-closed eye, original silhouette, lilac croissant and attitude. He is a local from the 19e, rather than a tourist caricature. The owner requested a small old-man beret on 2026-12-04, retaining the structured shape but fitting its band to his head. Keep that identity while drawing a suitable body/wing/leg pose for each activity. The croissant belongs in the croissant and full-logo versions; other activities do not include it.

## Editable Inkscape sources

- `assets/brand/real-paris-master.svg`: full logo with the small, tilted beret. Named layers separate parchment, lilac accents, architecture/lettering, Pidge and the beret.
- `assets/brand/pidge-master.svg`: standalone Pidge with cream feather/eye backing, original croissant and a separate beret layer.
- `assets/brand/pidge-icons-master.svg`: six-scene overview, with uniquely named editable paths and groups.
- `assets/brand/pidge/*.svg`: individual croissant, café, bicycle, canal, museum and newspaper scenes. Café Pidge sits and raises his cup; bicycle Pidge leans over the handlebars with bent legs at the pedals; canal Pidge strides; museum Pidge tilts his head toward the art; newspaper Pidge sits and holds his paper. Each keeps the original traced eye and shares the same fitted beret.

These are vector paths, not a PNG embedded in an SVG. The original drawing was traced, with texture flattened to the existing forest green `#305135`, parchment `#f1ead8` and lilac `#d9c5e3` palette. The original lettering is outlined, so these files do not require a font installation. The overview's editable captions use a generic sans serif font. Rendered and inspected with Inkscape 1.4.4. Inkscape is installed on the owner's Mac.

Open the relevant master in Inkscape and use the Layers and Objects panel. Retain the original reference. Keep the eye/expression, palette, facial character and beret consistent; redraw activity poses and use only the props appropriate to that scene. Export a copy for web delivery, retaining the editable source.

## Public website

Public SVG copies live in `public/brand/`. `BrandArt` handles base paths, dimensions and descriptive/decorative alternative text. The logo appears in navigation and the homepage; tour cards use the matching small scene; standalone Pidge lives in the footer. The cropped head/croissant icon and Apple icon are in `src/app/icon.svg` and `src/app/apple-icon.png`.

No additional image service, font dependency, subscription or account is required. These brand illustrations are separate from the licensed destination photography documented in `media.md`.
