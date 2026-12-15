# Everhome • Architectural images

Open [the comparison viewer](render-review.html) locally with the img and fonts directories in place. This file is for review. The landing page and its existing garage pair are unchanged.

## Image placement

- Use home-today.png and home-after.png as the full-resolution masters. Both use one fixed orthographic projection. Their pure white ground works with multiply on the paper background. Remove the old radial vignette from these images so the outside corners stay crisp. Apply blend mode to the image alone, never the pins.
- For normal viewing use img/web/home-today-960.webp and the 1680w alternative. Reserve the originals for zoom. Position each hotspot from img/hotspots.json against the uncropped image box, not its parent padding. Marker 5 remains at the cleared spot in the after view. Avoid clipping the numbered controls at narrow widths.
- In the existing 4:3 comparison cards, replace the 330% background enlargement with the dedicated room images at cover size and identical positions on both sides. The 960w WebPs cover standard card sizes. Bathroom and stair cards should anchor at 50% 72% to keep the tub base and first step. Hall should anchor at 50% 80% for path lights. Use the living pair centred for the rug. For the fifth card, crop the living pair to the left side of the frame, centred on the original ottoman at 21% x and 68% y. A 200% background size with CSS background-position 0% 85% focuses this area.
- The coffee table and its contents settle with the reduction in rug thickness. The hallway is a night view of the route shown in daylight in the house. The overhead view cuts down foreground walls and omits dressing that would appear suspended, including the overhead door trim. These are staged architectural illustrations, not survey or installation documents.

## Scan

The JPEG and transparent SVG share a 2560 by 2977 image plane. In the 260px panel, use the same sizing and positioning for both layers. A stretched SVG over a cropped image will drift. For the complete image use contain on both, centred. If cover is needed, zoom the wrapper, never a single layer. For a wide panel show a second expanded view so all four edge groups can be seen. The mirror stroke stops at the plant.

```css
.scan > img { position:absolute; inset:0; width:100%; height:100%; object-fit:contain; object-position:50% 50%; }
.scan > img:last-of-type { filter:none; pointer-events:none; }
```

For animated strokes, use one inline SVG with the delivered viewBox, the photo as its first image element and the supplied polylines after it. Remove the previous percentage wire coordinates. The JSON includes pixel coordinates, metre-space camera positions and targets, and horizontal spans. For perspective views the span is measured one horizontal metre ahead, with vertical lens shift. The tub exterior rises 0.4318 m from finished floor and the horizontal rail centreline is 0.8636 m above the shower plane. The clear opening between jambs is 0.7493 m.

## Material and photography credits

[Poly Haven](https://polyhaven.com/) supplied photographic textures for [oak planks](https://polyhaven.com/a/oak_wood_planks), [oak veneer](https://polyhaven.com/a/oak_veneer_02), [marble](https://polyhaven.com/a/marble_01), [plaster](https://polyhaven.com/a/grey_plaster) and [fabric](https://polyhaven.com/a/fabric_pattern_05). The stair view uses [Autumn Forest](https://polyhaven.com/a/autumn_forest_04). Framed prints use [Kiara](https://polyhaven.com/a/kiara_1_dawn), [Venice](https://polyhaven.com/a/venice_sunset) and [Spruit](https://polyhaven.com/a/spruit_sunrise).

The English, Spanish and Somali garage comparisons under img/rooms use 2K Gemini 3 Pro Image edits. Each after view uses the empty garage and a reference for the resident. Each before view uses the empty garage without the rail and its matching after photograph for the person, clothing and groceries. Each scene was rendered with the bag in hand.
