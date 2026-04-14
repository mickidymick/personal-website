---
name: Personal website build status
description: Current state of zachmcmichael.com - structure, what's done, what's pending
type: project
---

zachmcmichael.com is a recruiter-facing site built on Expo Router + React Native Web, deployed via GitHub Pages with a custom domain.

**Stack:**
- Expo Router 6, React Native Web, TypeScript
- Static export via `npx expo export --platform web` → `dist/`
- GitHub Pages deploy via `.github/workflows/deploy.yml` (push to main triggers deploy)
- Custom domain `zachmcmichael.com` via CNAME file in `public/`
- `vercel.json` still in repo as an unused fallback option (safe to delete)

**Pages:**
- `app/index.tsx` — Landing: hero, stats, about, project cards (VMem, yed), 3 publications, footer
- `app/vmem.tsx` — VMem detail: problem, architecture figure, solution, throughput figure, results, tech, related pubs, CTA
- `app/yed.tsx` — yed detail: header w/ logo on light blue circle, hero banner, 4 stats, role narrative, featured diff plugin (4 algorithms), LSP + mouse "IDE push" sections, ypm, plugin gallery, "How We Work", CTA. Buttons: My GitHub / yed core / yed website / Discord.
- `app/publications.tsx` — Header w/ stat bar (3 papers · 2 presentations · MEMSYS · ISMM · TACO), 3 papers, 2 presentations
- `app/+html.tsx` — root HTML with OG metadata + favicon link
- `components/NavBar.tsx`, `components/Footer.tsx` — shared chrome on every page
- Per-page `<title>` tags via `<Stack.Screen options={{ title }} />`

**Visuals wired in:**
- VMem: real architecture diagram + throughput chart cropped from MEMSYS '25 paper
- yed: hero, diff, LSP, mouse, ypm, tree_view, bookmarks, custom_frames screenshots from your-editor.org/assets/images/ (copied to public/images/ with `yed_` prefix)
- Favicon: ZM monogram on Colors.primary blue (assets/favicon.png + public/favicon.png)
- OG image: public/linkedin-banner.png (1584x396, slightly off the 1.91:1 ideal but functional)

**Pending:**
- Hero photo on landing page is a casual selfie with hat — swap for something more professional eventually
- ORNL line will need updating after Summer 2026 starts (currently date-neutral "Research Intern, Oak Ridge National Laboratory (Summer 2026)")
- Conference presentation photo (nice-to-have)
- TACO '25 paper PDF is missing from public/papers/ — user said it's fine for now

**How to apply:**
- Code-level changes: edit and push to main; the GH Actions workflow rebuilds and redeploys
- Site should remain project-focused and impact-focused, not resume-style
- For shared-credit projects (yed), keep attribution accurate (Brandon owns yed core)
