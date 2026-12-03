# Tour imagery — 2026-12-03

Fourteen selected images: nine tour covers, a second contemporary canal/Rotonde view and four historical images. All are downloaded and served locally as WebP files; the site does not hotlink images, load a paid image service or claim these are photographs taken by our guides. Existing user-supplied assets remain in the repository but the public tour covers and homepage gallery use the new credited collection.

## Sources and licence records

`src/data/media.json` drives alt text, attribution and the public `/image-credits` page. `docs/media-sources.json` records each exact source page, source file/download URL, licence, date checked, original dimensions and downloaded source SHA-256. Names, links and licences are visible on the site. The selected files are marked CC BY, CC BY-SA, CC0 or public domain by their individual Wikimedia Commons source records. CC BY-SA images retain their corresponding licence; the whole website is not represented as licensed under that image licence. No non-commercial-only, editorial-only or unlicensed stock result was selected.

The Charles X image is the public-domain-marked reproduction on Commons of Louis-François Lejeune’s painting of the Barrière de la Villette procession (1825), held at Versailles. It is not the similarly titled Carnavalet result and is not labelled CC0 Paris Musées. The separate French culture ministry catalogue validates the subject/artist/date; its RMN photograph carries a separate authorization notice and was not downloaded from that service. Source: https://commons.wikimedia.org/wiki/File:Lejeune_LF_Charles_X_1825.jpg

Historical context also includes Monet’s La Gare Saint-Lazare (1877, Orsay collection), a detail from Vanderlyn’s Versailles panorama (1818–19, The Met, CC0 source) and Atget’s Rue Lepic (1925, historical photograph). Historical captions identify the work and date. The Met painting is explicitly described as being in New York, not included in the Versailles visit. No historical scene is presented as current tour photography and no display guarantee is made.

## Optimization and layout

Each image has a full variant no wider than 1600 pixels and a 640-pixel variant. WebP quality 84/full and 80/small; orientation normalized. No colour retouching or generative changes. Full source composition retained in the files. Modern card/cover crops are made by CSS and disclosed on the credits page. Art and historical photographs display without a forced crop. Dimensions, responsive srcset/sizes and lazy loading reduce page transfer and layout movement; the tour detail cover loads eagerly. Fallback handling removes srcset when switching to the placeholder.

## Tour mapping

| Tour | Cover | Historical/context image |
| --- | --- | --- |
| Paris Highlights Bike Tour | Pont Alexandre III, Guilhem Vellut | — |
| Versailles | Palace/Orangerie reflection, Basile Morin | Vanderlyn panorama detail, 1818–19 |
| Louvre | Cour Carrée west façade, Guilhem Vellut | — |
| Montmartre | Sacré-Cœur from a garden path, Pierre Blaché | Atget’s Rue Lepic, 1925 |
| The Real Paris Tour | Saint-Martin footbridge, Superbass | Lejeune’s Charles X, 1825; modern Bassin/Rotonde view by Myrabella |
| Latin Quarter / Île de la Cité | Notre-Dame at dusk, DXR (2014) | — |
| Marais | Place des Vosges, Carl Campbell | — |
| Orsay | Main hall, Benh LIEU SONG | Monet’s La Gare Saint-Lazare, 1877 |
| Custom | Seine/Pont Neuf, Johannes Reimer | — |

Giverny remains hidden and has no new public image. Homepage gallery selects six of the same contemporary images with credits. For future image changes, obtain a reusable source/licence, add its media record and source evidence, generate both variants, assign the image to the appropriate public tour and check captions, alt text and responsive crops. Do not copy image search thumbnails or assume a site-wide Commons licence covers every individual file.
