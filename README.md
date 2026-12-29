# Personal website

Static portfolio for [dheerajnamburu.com](https://dheerajnamburu.com/), published by GitHub Pages from the root of `main`. There is no build step and no framework: hand-written HTML and CSS plus small scripts for motion and consent-based analytics.

The homepage includes Microsoft engineering results, selected projects, 22 Chrome extensions and 30 Mac apps. Each gallery entry links to a larger WebP screenshot; gallery.js adds filtering and keyboard navigation.

The selected logo and favicon use a clipped corner D in navy, white, and blue, chosen after reviewing twenty concepts at 16 and 32 pixels. SVG, ICO, and Apple touch icon variants are in `assets/brand/`.

The responsive homepage uses `home.css` and `orbit.js`. Orbit is a 96-frame Blender Cycles render of 156 plates and a moving core. The 1100px poster works without scripts. Scrolling drives the animation by default. Reduced motion removes easing and data saver avoids speculative decoding. The pause control is optional. Scroll, drag or use the arrow keys to scrub. Each of the 24 WebP sheets in `assets/orbit/` contains four 640px frames in row-major order. The player keeps at most five sheets in its decoded image map. GitHub links distinguish source builds from published releases.

## Pages

- `index.html`: homepage.
- `utilities/index.html`: directory of the 50 utility sites, 33 live on their own domains and 17 previews, grouped into six categories. Generated, see "Utility directory".
- `404.html`: not found page that GitHub Pages serves for unknown paths. It uses absolute URLs and is marked noindex.
- `filmycam/index.html`: redirect to the FilmyCam App Store listing.
- `robots.txt` and `sitemap.xml`: the sitemap lists `/` and `/utilities/`.

## Styles

- `home.css`: homepage layout and components. `styles.css`: legacy shared components used by the utility directory and 404 page.
- `utilities/utilities.css`: layout for the directory page only. It loads after `styles.css` and reuses its tokens.
- `styles.css` opens with two fallback `@font-face` rules (`DM Sans Fallback`, `Instrument Serif Fallback`) that scale Arial and Times New Roman to the web font metrics, so text holds its place while the fonts load. Re-measure the overrides if a font file changes.
- Bump stylesheet query versions in their consuming pages or template after changes. Analytics markup appears on the homepage and in the utility shell.

## Utility directory

`utilities/index.html` is generated. Do not edit it by hand.

Data is in `tools/utilities.json`, one record per site with `slug`, `name`, `url`, `domain`, `what` (one line description), `category`, `status` (`live` or `preview`) and `indexable`. Each live site needs a 640x400 WebP screenshot at `assets/utilities/<slug>.webp` and a 320x200 copy at `assets/utilities/<slug>-320.webp`.

```
python3 tools/gen_utilities.py .
```

The directory has its own header, contact, footer and consent template in `tools/utility-shell.html` so changes to homepage layout do not break regeneration.

## Local preview

Run `python3 -m http.server 4198 --bind 127.0.0.1` from this directory.

## Analytics

Google Analytics property: `558444854`. Web measurement ID: `G-P2LV2GRM83`. [Open the dashboard](https://analytics.google.com/analytics/web/#/a407854991p558444854/reports/intelligenthome).

Tracking starts only after visitors allow analytics. Advertising features are disabled. The footer lets visitors change their choice. Localhost does not send analytics.

Custom events: `contact_email_click`, `resume_download`, `project_visit`, `social_profile_click`, `utility_visit`, `game_visit`, `utilities_directory_click`, `reading_depth`, and `engaged_reading`. `utility_visit` records the site and whether it is live or a preview, `game_visit` covers Daily Cynthia, and `utilities_directory_click` covers homepage links to the directory. Google Analytics adds traffic sources, device information, approximate region, and engagement reports. These data do not identify anonymous visitors by name.

## Assets and dependencies

No CSS framework or other third party code is bundled. DM Sans and Instrument Serif are self hosted with their OFL licenses. DM Sans is trimmed to the 400 to 700 weight range. Product previews show actual app screens: CommandGate in demo state, Fouro's public guest interface, and FilmyCam's App Store imagery. Full resolution versions are retained for the gallery, with smaller WebP copies offered through `srcset`. Where an image fills a box with `object-fit: cover`, its `sizes` value has to cover the larger of the box width and the box height times the image ratio, so re-measure `sizes` when the card layout changes. `assets/utilities/` holds one screenshot thumbnail per live utility site in two widths. `assets/share/og-home-v1.png` is the 1200x630 image used for link previews.

## Publishing

Verify layout, local asset links, consent behavior, and JavaScript syntax before pushing to `main`. Wait for the GitHub Pages build to finish, then check the live HTML, stylesheet, image assets, resume, `/utilities/`, and analytics event delivery.
