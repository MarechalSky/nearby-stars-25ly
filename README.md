# The 25-Light-Year Neighborhood

An interactive isometric map and coordinate catalog of every catalogued star, brown dwarf and white dwarf within **25 light-years** of the Sun.

**Live website:** <https://marechalsky.github.io/nearby-stars-25ly/>  
**GitHub repository:** <https://github.com/MarechalSky/nearby-stars-25ly>

![Preview of the interactive isometric map](preview.png)

## Open it

Double-click **`index.html`**. It is fully self-contained: the catalog, CSS and JavaScript are all in that one file and the page uses system fonts, so there is no server and no internet connection is needed.

## What is in this folder

| File | What it is |
|---|---|
| `index.html` | The interactive viewer — open this first |
| `preview.png` | A 1440 × 900 preview of the default view |
| `preview-system.png` | Preview of the Alpha Centauri AB system view |
| `preview-sirius.png` | Preview of the compiled Sirius A–B orbit |
| `preview-hierarchy.png` | Preview of Gliese 229 with both its named barycenters |
| `preview-orbit-zoom.png` | Preview of the label-free main-map orbital zoom (Sirius) |
| `preview-candidate.png` | Preview of the Rigil Kentaurus b candidate-host view |
| `preview-exoplanet.png` | Preview of the AEgir + Epsilon Eridani dust-belt view |
| `preview-tau-ceti.png` | Preview of Tau Ceti’s broad diffuse debris belt |
| `preview-proxima-centauri.png` | Preview of the disputed 2017 Proxima Centauri belt model |
| `dust-volume.js` | Reusable UMD diffuse debris-belt renderer (also inlined into `index.html`) |
| `icon.svg`, `site.webmanifest` | Site icon and installable-web-app metadata |
| `data/nearby_objects_25ly.csv` | The complete object list with distances, RA/Dec, X/Y/Z and source fields |
| `data/nearby_objects_25ly.json` | The same catalog plus metadata, ready for other tools |
| `data/star_systems_25ly.csv` | One row per system, with member counts and members |
| `data/binary_orbits_25ly.csv` | Compiled relative orbits: pair, a, e, i, Ω, ω, T₀, P and reference |
| `data/binary_orbits_25ly.json` | Same orbit data in JSON form (also embedded in `index.html`) |
| `data/hierarchical_orbits_25ly.json` | Multi-level barycenter trees for the hierarchical triple/quadruple systems |
| `data/exoplanets_25ly.csv` | Experimental exoplanet entries (AEgir and the Candidate 1 planet) |
| `data/epsilon_eridani_dust_belts.csv` | Radial geometry, orientation and sources for the three Epsilon Eridani dust belts |
| `data/tau_ceti_dust_belt.csv` | Tau Ceti’s broad belt geometry and sources |
| `data/proxima_centauri_dust_belts.csv` | The disputed 2017 Proxima Centauri belt model and later non-detection |
| `README.md` | This document |

## What is included

**212 objects in 156 systems**, rebuilt on 2026-12-23:

- **156 stars** (including red, orange, yellow, white and blue-white main-sequence stars, subgiants and giants)
- **46 brown dwarfs** (L, T and Y dwarfs, including low-mass objects whose listed mass is below the hydrogen-burning limit)
- **9 white dwarfs**
- **1 Sun** at the origin of the coordinate frame
- **41 multiple systems** among the 156. Proxima Centauri is its own system; **Alpha Centauri AB** contains only Rigil Kentaurus (A) and Toliman (B).
- Two experimental exoplanet entries sit outside the 212-object stellar count: **AEgir** and **Rigil Kentaurus b (Candidate 1)**.

The nearest object is **Proxima Centauri** at 4.2465 ly. The farthest object just inside the limit is **WISE J2354+0240** at 24.9700 ly. The median distance is 18.91 ly.

Distance distribution: 4 objects at 0–5 ly, 11 at 5–10 ly, 43 at 10–15 ly, 75 at 15–20 ly and 79 at 20–25 ly.

The scope is point-like stellar and substellar objects. Exoplanets are not separate points on this scale; they share their host star's position. The object notes mention confirmed, candidate or refuted planets where the source list does.

## Coordinates

The coordinate frame is **heliocentric equatorial Cartesian**, with the Sun at `(0, 0, 0)`:

- **+X** points toward RA 0h, Dec 0° (the vernal equinox)
- **+Y** points toward RA 6h, Dec 0°
- **+Z** points toward the north celestial pole

For a distance `d` (light-years), right ascension `α` and declination `δ`:

```
x = d · cos(δ) · cos(α)
y = d · cos(δ) · sin(α)
z = d · sin(δ)
```

Distance in parsecs uses `1 pc = 3.261563777 ly`; `d_pc = d_ly / 3.261563777`. Coordinates in the CSV are rounded to six decimals.

Worked examples (all in light-years):

| Object | d (ly) | RA (°) | Dec (°) | X | Y | Z |
|---|---:|---:|---:|---:|---:|---:|
| Proxima Centauri | 4.2465 | 217.429167 | −62.679444 | −1.547718 | −1.184569 | −3.772814 |
| Barnard's Star | 5.9629 | 269.452083 | 4.693333 | −0.056831 | −5.942634 | 0.487900 |
| Sirius A | 8.7094 | 101.287083 | −16.716111 | −1.632612 | 8.180023 | −2.505083 |

### Isometric projection

The viewer is an orthographic renderer. Its default camera is at azimuth **45.0°** and elevation **arctan(1/√2) = 35.264°**, i.e. along `(1, 1, 1)` in the X/Y/Z frame. At that view the three axes are equally foreshortened by `√(2/3) ≈ 0.8165`, which is the defining isometric condition. The viewer also shows the live camera azimuth/elevation and labels the view **True isometric** only when the orientation is on that axis. Rotating the view leaves the renderer orthographic; pressing **Reset view** or the cube button returns to the true isometric camera.

## Using the viewer

- **Orbit:** drag anywhere on the map
- **Zoom:** mouse wheel or the `+` / `−` buttons
- **Pan:** Shift-drag or right-drag
- **Inspect:** hover a marker for a quick tooltip; click it to open the full record
- **Search:** names, systems, aliases, spectral types and object types (for example `Sirius`, `M5.5`, `WISE`, `white`)
- **Filter:** object-type chips and the maximum-distance slider
- **Multiple systems:** one marker is drawn per system; a thin outer ring marks a multiple system. Click the marker, then pick another component under **In this system**.
- **Centre in view:** moves the camera target to the selected object; **Sun** returns it to the origin
- **Orbit zoom (experimental):** for a multiple system with a published orbit, **Orbit zoom** in the detail panel flies the main map to stellar-orbit scale. You can also keep scrolling to zoom from 0.55× to 10,000,000×. Above the LOD threshold the system marker cross-fades into individual stars and their orbits; no map labels are drawn at that depth. Click **Show System** for the detailed, labelled view. Geometry is lazy, year-cached, screen-space culled and segment-strided, with the deep-zoom test holding 60 fps.
- **Show System:** appears for all 41 multiple-star systems and for the single-star dust/exoplanet hosts **Epsilon Eridani, Tau Ceti and Proxima Centauri**. It opens the full-screen 3D system view; **Back to map** restores the previous map state exactly. Esc steps back from a planet to its host, then from the host to the binary system, then closes. Published 3D orbits are compiled for **37 of the 41** multiple systems; the four without a complete published orbit are Gliese 412, Gliese 752, 2MASS 0939-2448 and GJ 3991 (see below).
- **Exoplanets:** for **Epsilon Eridani** (single star) press **Show System**; for **Alpha Centauri AB** press **Show System** and double-click **Rigil Kentaurus A** (or use the button in the right panel). Click a planet marker or its panel chip to replace the panel with the planet’s data; the back links/Esc step back to the star, then the system. The main map state is untouched throughout.
- **Aa:** toggles the ambient label layer (the selected and hovered labels remain)
- **Save PNG:** downloads whatever the canvas currently shows
- **Keyboard:** `/` focuses the search box; `R` resets the view

The left list shows every object sorted by distance. The right panel opens on Proxima Centauri and includes an **Overview** with counts and a distance histogram.

### System view

Every catalogued multiple system with a published set of Keplerian elements now opens the full 3D interface with its pair’s barycentric orbit and current positions in AU. Each right panel lists semi-major axis, eccentricity, inclination, longitude of the node, argument of periastron, periastron epoch, period, reference epoch, current separation, pair and source. The default camera is on the Earth side of the sky plane (north up, east left); drag to tilt/rotate and scroll to zoom.

The primary source is the **Sixth Catalog of Orbits of Visual Binary Stars (ORB6, USNO)**, using the best valid published solution for each system and preserving its grade and reference code. Names, parallaxes and most masses come from our catalog. Where a system has more than two catalog components, the plotted pair is named at the top of the panel (for example Omicron2 Eridani B–C or Epsilon Indi Ba–Bb). Three recent non-ORB6 results were added manually: **HR 7703** (González-Payo et al. 2026, arXiv:2605.04094), **SCR 1845-6357** (Kervella et al. / Gaia DR4 2026, doi:10.1051/0004-6361/202662807; its T₀ is derived from the published J2006.3 relative position), and **Epsilon Indi Ba/Bb** (Chen et al. 2022, AJ 163, 288, doi:10.3847/1538-3881/ac66d2; its T₀ is derived from the published 2008.915 position). A few missing catalog masses are handled by an equal-mass barycentric split, stated in the panel. **Gliese 412**, **Gliese 752**, **2MASS 0939-2448** and **GJ 3991** currently lack a complete published six-element orbit in the compiled sources; they keep the component-only view rather than showing invented elements.

#### Hierarchical barycenters

The system engine supports mass-weighted barycenter trees: each barycenter is the center of two children, and any barycenter that is a child moves around its parent orbit. Orbit curves are drawn around their moving barycenters, and each orbit takes the spectral-type palette colour of its sub-system’s brightest component (brightest by absolute magnitude, with mass as fallback).

All 12 catalogued triple/quadruple systems now have a full hierarchy: **Gliese 229**, **LTT 1445**, **GJ 1245**, **Gliese 570** (including D), **V1054 Ophiuchi** (all five stars), **Epsilon Indi**, **EZ Aquarii**, **Omicron2 Eridani (40 Eridani)**, **36 Ophiuchi**, **GJ 3522**, **Gliese 105** and **Gliese 667** — with every named barycenter in both the view and the panel. Published two-level orbits are used where available. For missing published outer/inner solutions the panel marks a **provisional circular orbit** derived from measured 3D/angular separations, published masses and Kepler’s third law; these include the wide companions of Epsilon Indi, 36 Ophiuchi, 40 Eridani, EZ Aquarii, V1054 Ophiuchi, Gliese 105, Gliese 667, GJ 3522, and Gliese 570 D. Notes and caveats are recorded in `data/hierarchical_orbits_25ly.json`.

When **Show System** is opened from a component, the whole hierarchy is built but the camera starts on that component’s parent orbit: the clicked star is centred and the view is zoomed to that sub-system (clamped to the available range). **View from Earth** returns to the full-system framing.

### Exoplanets and dust belts (experimental)

The exoplanet layer now includes **72 confirmed planets around 37 catalog stars** from the NASA Exoplanet Archive (transit, RV, astrometry and imaging), plus the curated **Rigil Kentaurus b** candidate:

- **AEgir (Epsilon Eridani b)** — confirmed; a = 3.53 AU, e = 0.06, i = 40°, Ω = 186°, ω = 268°, T₀ = 58017 MJD (2017.7205), P = 7.33 yr, M = 1.00 M_J (Thompson et al. 2025, arXiv:2502.20561).
- **Rigil Kentaurus b / Candidate 1 (Alpha Centauri Ab)** — unconfirmed; a = 1.64 AU, e = 0.33, i = 41°, P = 2.022 yr from Beichman et al. 2025 (arXiv:2508.03814). The published paper does not give a unique node/ω/T₀; the values shown (Ω = 54.74°, ω = 212.41°, T₀ = 2017.494) are one representative fit to its two published imaging epochs (C1 in 2019 and S1 in 2024).

Planet orbits are now drawn in the host star’s spectral palette colour with a graded trajectory: the arc near the planet is bright and the far side fades toward semi-transparent. Hovering over a planet (or selecting it) switches its full orbit to opaque. Where the archive has no published i/ω/T₀, a face-on orientation and zero/default phase are used for display and flagged in the planet panel. Single-star hosts open directly with **Show System**; multi-star hosts (LTT 1445 A, Epsilon Indi A, Gliese 667 C, etc.) are reached by double-clicking the host star in the hierarchy view.

Feedback update: the default planet-orbit stroke is thin with a one-sided fading trail and becomes slightly bolder and opaque when the planet **or its orbit/trail** is hovered; the transition eases in and out. All 12 hierarchy views draw planet orbits inline around their host star, fading in once the zoom is close enough. The **Exoplanet Hosts** catalog filter lists the 38 hosting stars. The right-edge **Settings** drawer (cogwheel) pulls out from right to left while the toolbar stays docked at the right; **Show Lines** draws every visible star from the Sun along the 0° equatorial plane to the star’s projection and then vertically up/down to the star. **Export SVG** (bold upward arrow) exports a transparent, background-less SVG at the current camera angle but with the entire 25-ly distance disk fitted untrimmed, including rings, spokes, axis directions, stars, labels and the same elbow Sun lines when enabled.

Inclinations: GJ 1061 = 77°, Luyten’s Star = 72°, 82 G. Eridani = 90°. Proxima Cen c remains a **Candidate** in the NASA Exoplanet Archive (checked 2026-12-24), so it is shown as a candidate rather than promoted to confirmed.

Epsilon Eridani’s debris belts are rendered as diffuse volumetric particle clouds at 3 AU, 20 AU and 69.6 AU. The outer belt uses the ALMA/Spitzer geometry (radius 69.6 ± 0.3 AU, width 10.5 ± 0.5 AU, inclination 33.7° ± 0.5°; Booth et al. 2017; Pearce et al. 2023). The inner/middle radii are from Backman et al. (2009) and Su et al. (2017), with illustrative widths. To keep the disks aligned with AEgir, their node and argument are set to AEgir’s Ω = 186° and ω = 268°, while the disk inclination remains 33.7° (ALMA’s unoriented ring measurement is Ω = −1.1°). The particle renderer uses fixed-pixel soft sprites: tight, readable belts when zoomed out and loose, borderless haze when zoomed in. It fades in over 1.8 s and fades out over 0.62 s when leaving the exoplanet view.

**Tau Ceti** — one broad outer debris belt. ALMA 1.3 mm fits give an inner edge of 6.2 (+9.8/−4.6) AU and an outer radius near 55 AU; Herschel gives inclination 35° ± 10° and major-axis PA 105° ± 10° (MacGregor et al. 2016, arXiv:1607.02513; Lawler et al. 2014, MNRAS 444, 2665). The displayed radial range 6.2–55 AU and the vertical thickness are illustrative of that broad, shallow belt. Open **Tau Ceti → Show System**.

**Proxima Centauri — disputed.** Anglada et al. (2017, ApJ 850, L6; arXiv:1711.00578) reported ALMA dust at roughly 1–4 AU and a marginal possible belt near 30 AU with i ≈ 45° and major-axis PA ≈ 140°. However, Chittidi et al. (2026, ApJL 1009, L14) reanalysed deeper 2019–2023 ALMA data and found no clear circumstellar-dust signature around Proxima Centauri. The module therefore shows the 2017 model very faintly and labels the belts **disputed**; the inner-belt inclination is unmeasured and is adopted from the tentative outer belt for illustration. Open **Proxima Centauri → Show System**.

The reusable renderer is `dust-volume.js` (also inlined into `index.html`). It exports a `DustVolume` class in the browser and via CommonJS. It accumulates seeded soft particles in a half-resolution offscreen layer, then composites with a zoom-dependent soft blur: the result is a continuous, faint smoke-like disk, with stronger grain/edges on close zoom. Belts can be Gaussian rings (`radius`, `halfWidth`, `halfHeight`) or a uniform broad annulus (`innerRadius`, `outerRadius`), and orientation accepts `inclination`, `node` and `argument`.

```js
const dust = new DustVolume(belts, { seed: 20261224 });
dust.fadeIn(performance.now(), 1800);
dust.draw(ctx, (x, y, z) => ({ x: px, y: py }), { now, zoom, width, height });
dust.fadeOut(performance.now(), 650);
```

## Catalog columns

| Column | Meaning |
|---|---|
| `id` | Stable object ID, `OBJ-0001` … `OBJ-0212` |
| `name` | Display name, e.g. `Sirius B` |
| `system` | System display name, e.g. `Sirius` |
| `component` | Component letter where the source provides one (`A`, `Ba`, …) |
| `object_type` | `Star`, `Brown dwarf`, `White dwarf` or `Sun` |
| `spectral_type` | Spectral class as listed in the source |
| `constellation` | IAU constellation abbreviation from the source |
| `distance_ly` / `distance_err_ly` | Adopted distance and its listed uncertainty in light-years |
| `distance_pc` | Distance in parsecs |
| `distance_rank` | Rank by distance; 1 is the Sun |
| `ra_deg`, `dec_deg` | J2000 right ascension and declination in degrees |
| `x_ly`, `y_ly`, `z_ly` | Heliocentric Cartesian coordinates in light-years |
| `x_pc`, `y_pc`, `z_pc` | The same coordinates in parsecs |
| `parallax_mas`, `parallax_err_mas` | Published parallax and uncertainty in milliarcseconds |
| `apparent_mag`, `apparent_band` | Apparent magnitude; band is `V`, or `J` for the brown-dwarf entries that list J magnitudes |
| `absolute_mag`, `absolute_band` | Absolute magnitude where the source lists it |
| `mass_msun` | Mass in solar masses where listed |
| `aliases` | Alternatives, separated by `;` in the CSV |
| `notes` | Source notes (planets, flares, binarity, distance caveats, etc.) |
| `list_source`, `source_url` | Which of the two source lists supplied the row |

The JSON also includes `system_id`, `system_members`, `system_distance_ly` and `system_x_ly`/`system_y_ly`/`system_z_ly` per object, plus a `meta` block with formulas, counts, sources and quality checks.

## Data sources and checks

Primary sources, retrieved **2026-12-23**:

1. [Wikipedia — List of nearest stars](https://en.wikipedia.org/wiki/List_of_nearest_stars) — 132 non-solar components within 20 ly.
2. [Wikipedia — List of star systems within 20–25 light-years](https://en.wikipedia.org/wiki/List_of_star_systems_within_20%E2%80%9325_light-years) — 79 components in the 20–25 ly shell. This fetch also included the Y-dwarf **CWISE J1055+5443** at 22.5 ly, which was not in the earlier working extraction.
3. [CNS5 — Fifth Catalogue of Nearby Stars (Golovin et al. 2023)](https://cdsarc.cds.unistra.fr/viz-bin/cat/J/A+A/670/A19), used only as an independent QA cross-check.

Checks performed when the catalog was built:

- **212 / 212** objects have finite coordinates, and every non-solar object has RA, Dec and distance.
- The forward RA/Dec → X/Y/Z transform and its inverse agree to better than 0.001 ly (maximum rounding residual: 6.2 × 10⁻⁷ ly).
- **205 of 211** non-solar objects find a plausible CNS5 counterpart within 2′ and 15 %. The median absolute distance difference is **0.0035 ly** and the 95th percentile is **0.17 ly**.
- The largest differences (Gliese 667 and Furuhjelm 46, about 1.3 ly) reflect materially different published parallaxes, not a coordinate-transform problem. The catalog keeps the distance from the primary source list rather than silently mixing catalogues.

Classification is derived from the listed spectral class and mass: `D…` spectral types are white dwarfs; `L/T/Y` types and objects below 0.075 M☉ are brown dwarfs; the rest are stars. LP 944-20 is treated as a brown dwarf even though the source leaves its mass blank and gives M9V.

## Rebuild and verify

The viewer source lives in `scripts/` (`viewer.css`, `viewer.js`, `viewer_template.html`). The catalog build fetches the two Wikipedia pages live, adds the Sun, computes the Cartesian coordinates and writes the CSV/JSON. The viewer build embeds the JSON into `index.html`.

With the Python runtime used for this build:

```powershell
$py = "C:\Users\ASUS\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\python\python.exe"
& $py scripts\build_catalog.py
& $py scripts\build_viewer.py
& $py scripts\verify_catalog.py
```

`build_catalog.py` needs internet access because it re-reads the live Wikipedia lists. `build_viewer.py` and the viewer itself do not.

## Putting it online

This folder is the whole website. There is no build step and no server-side code, so any static host will work.

- **GitHub Pages (current deployment):** published from the `main` branch root at <https://marechalsky.github.io/nearby-stars-25ly/> with HTTPS enforced. To update it, commit the changed files to `main` in the repository above.
- **Netlify:** drag this folder onto Netlify Drop, or connect the repository with publish directory `.`.
- **Cloudflare Pages:** connect the repository, leave the build command empty and set the output directory to `.`.
- **Any web host / nginx / Apache:** upload the folder. `index.html` is the front page.

To preview it locally with Python:

```powershell
& $py -m http.server 8787 --bind 127.0.0.1 --directory nearby-stars-25ly
# then open http://127.0.0.1:8787/
```

The deployed page already includes a canonical URL and absolute `og:image` pointing at the GitHub Pages address. If you move it to a custom domain, update those tags in `scripts/viewer_template.html` and rebuild, or edit them directly in `index.html`.

## Source data notes

- Distances are the values published in the two source lists, which combine Gaia and other parallax measurements; where the source has an uncertainty it is preserved. The `CWISE J1055+5443` distance in the live list is asymmetric (`22.5 +2.6 −2.0` ly), so only the central value is stored.
- Tight binary components share essentially the same coordinate at this scale; they overlap and are deliberately grouped into one system marker in the viewer. Component positions that differ by arcseconds are still distinct rows in the catalog.
- The Sun's row has no RA/Dec by definition; it is the origin.
- Two `WISE`/`2MASS` designations use hyphen-minus in the output (for example `WISE 0855-0714`) after normalising the typographic minus signs used in the source tables.
