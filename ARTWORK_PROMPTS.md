# ARTWORK_PROMPTS.md: artwork to create for the invitation

Every file below goes in `assets/<folder>/` with the **exact name**. Until a file exists, the site shows a dashed **PLACEHOLDER** box (temporary, not real artwork).

## Rules for all images
- Same artist style in every image (generate them in one session, reuse the same style/seed/reference image).
- Format **WebP** (or PNG, then convert to WebP), keep each file under ~400 KB.
- "Transparent" = real alpha background (remove background if the generator cannot).
- No text, no watermark, no logos in any image. No customer photos, ever.
- Do not copy another studio's artwork. Generate your own set and keep your licence/terms.

## MASTER STYLE (paste at the start of every prompt)
> Painterly semi-realistic Indian devotional digital illustration, soft cinematic twilight lighting, deep royal purple, magenta-pink and lavender mist, warm gold highlights, glowing brass diyas, pink lotuses, richly detailed jewellery and silk, dreamy atmosphere, high detail, no text, no watermark.

**Negative prompt:** cartoon, chibi, flat vector, 3D render, stock photo, text, watermark, extra fingers, distorted face, blurry, low resolution.

## Cover (scene 0)
| File | Size | Prompt (after the master style) |
|---|---|---|
| `cover/card-texture.webp` | 1080×1920 | Deep royal purple textured handmade paper, subtle gold foil border inset from the edge, soft vignette, empty centre. |
| `cover/radha-krishna-frame.webp` | 1200×1100, transparent | Ornate gold-bordered painting corner piece: Krishna playing a flute, Radha resting her head on his shoulder, pink lotuses, glowing palace by a lake at dusk, peacock-feather crown. |
| `cover/wax-seal.webp` | 600×600, transparent | Round gold wax seal with an embossed peacock feather, two hanging gold tassels, glossy metal, top-down. |
| `cover/sky-clouds.webp` | 1080×1920 | Soft pale blue and white clouds, bright dreamy sky, no objects. |

## Hero and bridges (scenes 1, 2, 4, 6)
| File | Size | Prompt |
|---|---|---|
| `hero/sky-bg.webp` | 1080×1920 | Misty pink-purple twilight sky, floating glowing lanterns, soft bokeh, empty (no people), usable as a seamless full-page backdrop. |
| `hero/radha-krishna.webp` | 1000×1500, transparent | Radha with bowed head holding her pink silk sari, Krishna standing behind her holding her hand, peacock feather crown, flute at his waist, gold jewellery, full figures. |
| `hero/shrub-diya.webp` | 900×1100, transparent | Golden-yellow flowering shrub beside a carved stone pedestal with a lit brass diya and jasmine garland. |
| `bridge/lotus-pond.webp` | 1080×1500 | View over a still pond with pink lotuses, floating diyas and soft reflections of lantern light, dusk. |
| `bridge/pedestal-flute.webp` | 1080×1500 | Carved stone pedestal on water holding a flute, peacock feather and jasmine garland, flowing pink drape, lotuses, reflections. |
| `ceremony/seated-by-water.webp` | 1080×1500 | Radha and Krishna seen from behind, seated by calm water, flowing pink drape, golden reflections, lotuses, dusk. |

## Panel frames (scenes 3, 5, 7, 8): three different designs
Centre of each frame must be **transparent or very dark purple** (text sits there). Size 1200×1500, transparent.
| File | Prompt |
|---|---|
| `frames/families-arch.webp` | Scalloped Mughal arch frame with carved pillar, pink bougainvillea and blossoms on the left, gold trim. |
| `frames/festivities-arch.webp` | Same arch shape, marigold and rose garlands, hanging gold lamps, pillar on the right. |
| `frames/ceremony-arch.webp` | Same arch shape, white and pink floral swags, lotus buds at the base, warm gold glow. |
| `frames/venue-arch.webp` | Same arch shape, blossoming trees and fireflies, lavender flowers, gold trim. |

## Festivities icons (scene 5), 512×448, transparent, gold relief or line style
| File | Prompt |
|---|---|
| `icons/haldi.webp` | Brass bowl of turmeric paste with marigold petals, gold. |
| `icons/mehendi.webp` | Round mehendi mandala motif with a small leaf spray, gold lines. |
| `icons/sangeet.webp` | Indian dhol drum with ornate straps, gold and red. |
| `icons/wedding.webp` | Small wedding mandap with four pillars and canopy, gold line art. |
| `festivities/krishna-back.webp` | 1000×1100, transparent. Krishna from behind with flute and peacock feather, foliage and lit diyas. |

## Ceremony and venue (scenes 7, 8)
| File | Size | Prompt |
|---|---|---|
| `ceremony/mandap.webp` | 1080×1200 | Floral wedding mandap arch, pink drapes, hanging gold lights, Krishna and Radha seated from behind facing a sacred fire/diya, lotus pond foreground, golden glow. |
| `venue/building-icon.webp` | 512×352, transparent | Gold line-art illustration of a grand palace-style wedding hall facade. |
| `venue/garden-night.webp` | 1080×1200 | Night garden with a lit gold gateway, stone steps, lamp posts, pink blossom trees, lotus pond with reflections. |

## Closing and effects (scene 9, all scenes)
| File | Size | Prompt |
|---|---|---|
| `closing/dusk-garden.webp` | 1080×1920 | Dusk garden path with glowing lamps, water reflections, distant lit palace, deep purple sky. Different composition from the venue image. |
| `closing/couple-silhouette.webp` | 900×800, transparent | Radha and Krishna far away, gentle gold rim light, seen from the side. |
| `fx/petal-rose.webp` | 128×160, transparent | Single pink rose petal, soft shading. |
| `fx/petal-marigold.webp` | 128×160, transparent | Single orange marigold petal. |
| `fx/petal-lotus.webp` | 128×160, transparent | Single pale pink lotus petal. |
| `fx/peacock-feather.webp` | 200×300, transparent | Small gold-and-teal peacock feather icon. |

## Fonts (optional, put in `assets/fonts/`)
`PinyonScript-Regular.woff2`, `CormorantGaramond-Regular.woff2`, `NotoSerifBengali-Regular.woff2` (all free Google Fonts). Without them the browser uses fallback fonts.
