# SS Exterior — website refinement

The public website now follows the client's supplied campaign direction: warm
ivory, charcoal, brass, architectural serif headings and restrained motion.
The existing project photographs, partner names, phone numbers, email, Instagram
profile and studio address have been retained.

## Public experience

- A refined, scalable architectural SS monogram, consistent wordmark and favicon.
- Seven client-supplied project photographs, with counts derived from the data.
- Exterior/interior filters and a keyboard-accessible project viewer. Arrow keys
  navigate projects; Escape and the backdrop close the viewer and restore focus.
- Six material categories with coordinated project imagery and sample enquiries.
- An on-demand Three.js residential facade concept with orbit controls, keyboard
  rotation, zoom, reset, three material palettes, daylight/evening and optional
  rotation. Animation pauses outside the viewport and when the tab is hidden.
  A photographic preview is shown when WebGL is unavailable.
- Both supplied promotional films, opened on request with native video controls.
- A project brief form that opens a prepared WhatsApp message for the selected
  partner. Required fields use browser validation. It does not send a message
  automatically or calculate an unverified price.
- Direct Instagram, WhatsApp, telephone, email and Google Maps links.
- Responsive navigation, visible keyboard focus, native dialogs, reduced-motion
  support, a mobile contact bar and a working 404 page.

The 3D study is an original, proportioned web model inspired by the supplied
architectural imagery. It is labelled as an illustrative concept, not as a
measured building model or a Blender deliverable. Project-specific drawings and
dimensions would be needed for a faithful engineering model.

## Media and provenance

`public/images/refined/manifest.json` records the photograph sources and
treatments. Original photographs remain in the collection; existing originals
and all files in Downloads were left intact.

The featured hero, `public/images/refined/curved-residence-editorial.webp`, was
refined using the built-in image-generation tool. The page labels it as a
refined editorial visual. The original curved-residence photograph is used in
the project viewer. The seven original photos were encoded as WebP without
inventing extra resolution or altering their architectural content.

Image-generation prompt:

> Edit target: the supplied photograph of the curved-front residence. Create a meticulously retouched professional architectural photograph for SS Exterior's premium website. This is photo finishing of the SAME REAL building, not a redesign. Preserve precisely its floor count, proportions, curved balconies, every opening/window/door, gate, C 35 sign, patterned glass balustrades, grey stone surfaces, warm timber soffits and all structural details. Remove overhead electrical wires and the bird, street hose and small foreground construction clutter. Correct subtle perspective and exposure naturally. Render crisply resolved stone, timber and glass with tasteful natural warm early-evening light and the existing linear warm lighting gently illuminated. Subtle natural sky; realistic colour balance, restrained saturation and architectural editorial quality, not fantasy or a glossy CGI redesign. Keep the house fully visible in a tall portrait composition suitable for a website hero. No added people, text, watermarks, logos or objects. Do not invent new landscaping, floors, fittings or buildings. High quality 1536 by 2048 style portrait.

`public/media/brand-film.mp4` is the supplied 58-second promotional video;
`public/media/project-film.mp4` is the supplied 40-second WhatsApp film. Both
were encoded to 720 × 1280, retaining the supplied audio and adding MP4 fast-start
metadata. Together they are approximately 8.4 MiB. Video playback only begins
after a visitor explicitly opens a film.

Manrope and Cormorant Garamond are hosted locally. Their SIL Open Font Licenses
are included in `public/fonts/`. No external font request is needed at runtime.

`scripts/prepare_media.py` documents the original media preparation. It is a
maintenance utility with local source paths and optional Python dependencies;
it is not needed to build or run the website. All final assets are in `public/`.

## Rendering and implementation

The marketing page is server rendered, with client components for interactions.
The root no longer waits for Redux persistence to reveal public content. The
legacy state/provider modules remain available for future application features.
The single-page showcase has no route-level loading gate; native content and
project photography remain visible with JavaScript disabled.

The Three.js bundle loads when its section approaches the viewport. The previous
full-page animated canvas and site-wide client state providers are not loaded
by the marketing route. The static export includes canonical metadata, social
previews, local-business structured data, `robots.txt` and `sitemap.xml`.

Contact details: `src/config/site.ts`. Portfolio, materials and films:
`src/config/portfolio.ts`. The external contact buttons use native links/forms,
so their operation does not depend on a scripted popup.

## Local review

```powershell
pnpm install --frozen-lockfile
pnpm dev
pnpm type-check
pnpm build
```

Open `http://localhost:3000`. For a static production preview, serve the `out/`
directory with an HTTP server after building. `next start` is not the preview
command for this project's `output: 'export'` configuration.

Browser verification covers destination popups using locally intercepted pages,
so no test lead or message is sent to Instagram, WhatsApp or a client contact.

## Completed verification

- The Next.js production build and TypeScript validation passed. The home route
  reports approximately 120 kB of first-load JavaScript; the 3D module is loaded
  separately when its section approaches the viewport.
- Browser checks passed at 320, 360, 375, 390, 768, 1024, 1440 and 1920 pixels.
  These check both page width and the rendered headline bounds after fonts load.
- Instagram and WhatsApp open the configured destinations. The enquiry form
  preserves the selected partner, name, location, service, area and notes.
- All seven project images load. The exterior/interior counts are five and two.
  Filtering, the image viewer, keyboard navigation, Escape and backdrop dismissal
  passed, together with the material accordion and FAQ interactions.
- Both encoded films load at their expected durations with native controls.
- The 3D concept renders, palette changes update the canvas, and lighting and
  rotation controls work. Static shadows are reused, and an idle scene is not
  repeatedly redrawn. The viewport/tab visibility handlers pause its animation
  loop when the visitor cannot see it.
- The public page remains visible with JavaScript disabled. A photographic
  preview replaces the interactive model when WebGL is unavailable.
- No JavaScript or browser console errors were observed in these checks.
  Cancelled video requests on closing a film are expected browser behaviour.
- The export includes working robots, sitemap, favicon and 404 assets.

The development preview is served on `http://localhost:3000`. Deployment has not
been performed as part of this local refinement.
