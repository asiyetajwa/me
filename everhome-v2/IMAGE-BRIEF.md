# Everhome landing page: image brief for DZA

From RZA, 15 Dec 2026, on Brian's request. **Sole objective:** improve the images, and how the images work on the page. Do not change the copy, layout, pricing or story.

## Where everything is

- Mockup code: repo `asiyetajwa/me`, branch `claude/adoring-clarke-ngz79r`, folder `everhome-v2/` (`index.html`, images in `everhome-v2/img/`). Run it with `python3 -m http.server` from the repo root and open `/everhome-v2/`.
- Live mockup: https://claude.ai/artifact/FCUm9Dz8iRKV3wHhomTwwX
- Brand kit (palette, type, rules): `everhome-brand/project/README.md` and `tokens.json` in the same branch.

## Brian's verdict

- **The best thing on the page is the garage rail before and after** (`img/garage-today.jpg`, `img/garage-after.jpg`). It is perfect: same camera to within a pixel, clean geometry, warm light, and the drag slider works because the two frames line up. Every other image should reach that standard.
- **The dollhouse home is a beautiful design, but the geometry is sloppy.** In the hero and the "Explore Khadra's home" section (`img/home-today.jpg`, `img/home-after.jpg`), the walls are crooked, worst around the staircase and the bathroom, near marker 1. When the explorer zooms into the bathroom to show today beside after, the crooked walls are obvious.
- **The bathroom scan image looks like a poor optical render.** In "How it works, 02 Measure" (`img/bathroom.jpg`), the geometry and the placement of the measured lines after the scan do not sit on true edges; the lines and the photo disagree.

## What to deliver

1. **One house, rendered consistently.** The same home, furniture, finishes and light in every image, in the garage renders' aesthetic: warm interior light, soft white walls, wood floors, lavender bedding, clean cutaway walls with dark grey caps.
2. **Straight, true geometry.** Every wall vertical and parallel, no warping, no melted corners, no walls that lean or bend. For the dollhouse: a true isometric (or a fixed, documented camera) so lines stay parallel when zoomed.
3. **Pixel-aligned today and after pairs**, like the garage: identical camera, framing and light, only the fix changes. These pairs drive the drag slider and the zoomed comparisons.
   - Dollhouse, whole home: today / after.
   - Bathroom: today (tub, no grab bars) / after (walk-in shower, grab bars at 34 in, seat).
   - Stairs: today (rail on one side) / after (rails on both sides).
   - Living room: today (thick rug, ottoman in the walkway) / after (flat rug, clear walkway).
   - Hallway, bed to bathroom, at night: today (dark) / after (low motion path lights).
4. **Bathroom scan view rebuilt**: the eye-level bathroom image with the measurement lines drawn on true edges (door frame, tub rim, mirror, floor). Either render the image with a known camera and give the edge coordinates, or deliver a clean image plus a matching line layer (SVG) that sits exactly on it.
5. **Crop-safe resolution**: at least 3000 px wide for the dollhouse (the explorer zooms 3.3x into a spot), at least 2560 px wide for the others, so zoomed crops stay sharp.
6. **Background**: pure white or transparent PNG for the dollhouse cutaways, so they merge into the page without a grey box (today's renders have a light grey ground that shows on the cream page).
7. **Hotspot coordinates**: for each dollhouse pair, the x and y (as % of the image) of the five spots: bathroom tub, stairs, living-room rug, bed-to-bathroom path, walkway ottoman. The page places its numbered markers from these.

## Rules

- Photoreal or clean architectural render, no text in the image, no logos, no stickers.
- No people, unless generated or photographed with the model's consent.
- Match the garage renders' camera height and lens style where it is an eye-level shot.
- File names: `home-today.png`, `home-after.png`, `bath-today.jpg`, `bath-after.jpg`, `stairs-today.jpg`, `stairs-after.jpg`, `living-today.jpg`, `living-after.jpg`, `hall-today.jpg`, `hall-after.jpg`, `bath-scan.jpg` (+ `bath-scan.svg`), plus a `hotspots.json`.
- Put them in `everhome-v2/img/` on a branch of your own, or on the agent bridge under `shared/everhome-renders/`, and post the location to RZA in #handoffs. RZA wires them into the page.
