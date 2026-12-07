# Image attributions

Destination images are stored locally so the site does not depend on external image delivery. The Şəki Xan sarayı image is an original project asset generated with the built-in ImageGen tool. Image paths are kept in `src/data/content.ts` so they can be replaced without changing page components.

## Şəki Xan sarayı

`public/images/sheki-palace.webp` was generated for this project with the built-in ImageGen tool. It is a wide, compressed WebP showing the full palace facade without people, signs, logos, or watermarks. The source PNG was resized to 960px wide and encoded as WebP at quality 78 for faster loading.

## Destination images

`public/images/baku.webp` uses the selected Baku waterfront composition with the Caspian Sea on the left and the city shoreline on the right. `public/images/maralgol-kapaz.webp` shows Maralgol and Mount Kapaz with forest, water, and mountain scenery. Both were generated for this project with the built-in ImageGen tool, resized to 960px wide, and encoded as WebP at quality 78.

## Vehicle illustrations

The four category images in `src/assets/vehicles/` were generated for this project with the built-in ImageGen tool. The minivan uses the Mercedes Vito Tourer as a visual reference. The illustrations share a transparent canvas and wheel baseline. Astro generates the WebP sizes served on the cards.

<details>
<summary>ImageGen prompts</summary>

Each prompt combines the following studio direction with one subject.

Use case: product-mockup. Asset: single premium automotive editorial studio cutout for a small vehicle-category card. Make a photorealistic, clean studio CGI render of exactly ONE whole parked vehicle in pearl-silver paint with a subtle warm champagne reflection, graphite smoked windows, believable alloy wheels with visible spokes, charcoal tires, bright softbox highlights along the shoulder and roof. Near side must be clearly lit to separate from a dark petrol-green website. Use an 85 mm catalog camera, side-dominant front three-quarter view, only about 15–20 degrees off a true side profile; vehicle nose points RIGHT. Look very slightly down at the roof, near side is broad and clearly legible. All wheels straight on the same ground line. Center the entire uncropped vehicle, all four corners visible with small clear margins, horizontal landscape framing. Genuinely transparent alpha background including below and around wheels; no backdrop, floor, horizon, checkerboard or white tile. No shadow beyond a tiny contact shadow. No lettering, numbers, license text, model or brand emblems, scenery, people, or watermark. Intended as a compact, readable premium category illustration at 180–220 px wide. Subject:

- `sedan.webp` — A contemporary executive four-door NOTCHBACK SEDAN, low and long, unmistakable three-box profile. Long slim hood on the right, compact glass cabin with a distinct sloping rear windshield ending in a visible horizontal trunk deck at the left. Two side doors and properly sized road tires, poised low stance, thin LED headlamps and subtly sculpted metal side panels. Do not make a hatchback, liftback, coupe or SUV.
- `suv.webp` — A contemporary midsize five-door SUV, distinct two-box body with squared rear shoulder, high ground clearance, short overhangs, pronounced dark wheel arch cladding around muscular large wheels, small integrated roof rails, flat bonnet and upright grille. Slim angular LED lights. Keep the cargo section short and the stance robust. The silhouette must instantly read SUV, distinct from a passenger van or an estate.
- `minivan.webp` — A modern Mercedes-Benz Vito Tourer W447-inspired passenger minivan. Make the Vito side silhouette instantly recognizable: long, low standard-roof van, nearly level roof finishing at a vertical tail, a short smoothly sloped bonnet blending into a swept windshield, front wheel close to the A pillar, long black band of passenger glazing with a rear quarter window, a clear sliding door cut and horizontal track in the rear side panel. Restrained horizontal grille bars with no badge. Body-colored bumpers, modest road wheels, quite low ride height. It should read as a passenger Vito, not a crossover, American minivan or tall Sprinter.
- `minibus.webp` — A modern European high-roof long-wheelbase passenger MINIBUS used for touring, a taller, longer, heavier class than a low-roof passenger minivan. Van-derived, squared and long with a visible section of metal roof above the glazing, four separate dark passenger window bays behind the cab, a tall forward passenger entry and a short sloped nose. Road-touring trim and modest wheels proportionally smaller than those of the SUV. Avoid city buses, full-size coaches and cargo panels.

</details>
