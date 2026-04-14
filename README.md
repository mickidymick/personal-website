# zachmcmichael.com

Source for [zachmcmichael.com](https://zachmcmichael.com) — my personal site covering my research (VMem, memory systems publications) and open-source work (yed plugin ecosystem).

## Stack

- [Expo Router](https://docs.expo.dev/router/introduction/) (file-based routing)
- React Native Web + TypeScript
- Static export, hosted on GitHub Pages

## Local development

```bash
npm install
npm run web        # or: ./start_website.sh
```

Opens the dev server at `http://localhost:8081`.

## Build

```bash
npm run build      # npx expo export --platform web
```

Outputs static site to `dist/`.

## Deployment

Pushes to `main` trigger `.github/workflows/deploy.yml`, which builds the static site and publishes it to GitHub Pages. The custom domain (`zachmcmichael.com`) is configured via `public/CNAME` and DNS records at the registrar.

## Project layout

```
app/                  # Routes (one file per page)
  _layout.tsx         # Root layout, NavBar, fonts
  +html.tsx           # Root HTML (meta tags, OG, favicon)
  index.tsx           # Landing page
  vmem.tsx            # VMem research project page
  yed.tsx             # yed plugin work page
  publications.tsx    # Publications list
components/           # NavBar, Footer
constants/colors.ts   # Theme tokens
public/               # Static assets (PDFs, images, favicon, CNAME)
assets/               # Bundled assets (favicon source, hero photo)
```
