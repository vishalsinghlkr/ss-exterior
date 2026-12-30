# SS Exterior

A responsive architectural facade and interior showcase for SS Exterior,
Gurugram. Built with Next.js 15, React 19, TypeScript and Three.js, and exported
as a static website for Cloudflare Pages.

The site includes seven project photographs, a filtered project viewer, six
material categories, an interactive architectural concept, two promotional
films and a project enquiry that opens WhatsApp with a prepared brief.

## Local development

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000). If pnpm is not installed locally,
the existing dependencies can be used with `npm run dev`, or use
`npx --yes pnpm@10.11.0 dev`.

## Verification and production export

```sh
pnpm type-check
pnpm build
```

The deployable website is written to `out/`. Preview that directory using a
static HTTP server, for example:

```sh
python -m http.server 3000 --bind 127.0.0.1 --directory out
```

This project uses `output: 'export'`; `next start` does not serve this output.
The existing GitHub Actions workflow deploys `out/` to Cloudflare Pages.

## Editing content

| Content                                                        | Location                                   |
| -------------------------------------------------------------- | ------------------------------------------ |
| Business details, partner contacts, Instagram and address      | `src/config/site.ts`                       |
| Project collection, materials, film metadata and enquiry links | `src/config/portfolio.ts`                  |
| Page sections and marketing copy                               | `src/app/page.tsx`                         |
| Interaction components                                         | `src/components/site/`                     |
| Architectural concept and controls                             | `src/components/3d/ArchitecturalModel.tsx` |
| Layout, typography and responsive styles                       | `src/app/globals.css`                      |
| Monogram and favicon                                           | `public/brand/`                            |
| Project photographs and editorial visual                       | `public/images/refined/`                   |
| Promotional videos and posters                                 | `public/media/`                            |

The public page renders without a site-wide state hydration gate. Interactive
sections hydrate independently, and the 3D bundle loads near its viewport.
The original Redux, MUI and styled-components modules remain available for
future application features.

All runtime media and fonts are local. The supplied films retain their original
audio. The hero is labelled as a refined editorial visual; original project
photographs remain available in the gallery. The 3D model is an illustrative
concept, with palettes and daylight/evening controls.

See [the refinement notes](docs/REFINEMENT.md) for asset provenance, the image
refinement prompt, implementation details and verification coverage. The
optional `scripts/prepare_media.py` records local asset preparation and is not
required for installation, builds or normal development.
