---
name: Website deployment references
description: External systems for zachmcmichael.com - registrar, hosting, repo locations
type: reference
---

External resources for the personal website:

**Domain:**
- `zachmcmichael.com` registered at **GoDaddy**
- DNS configured 2026-04-14: four `A @` records pointing to GitHub Pages IPs (185.199.108-111.153) + `CNAME www → mickidymick.github.io`
- GoDaddy auto-creates a `WebsiteBuilder Site` A record on @ — must be deleted to prevent conflict
- GoDaddy may also auto-create a default `CNAME www → zachmcmichael.com.` — delete before adding GH Pages CNAME

**Hosting:**
- GitHub Pages, served from the `mickidymick/personal-website` repo
- Deploy: GitHub Actions workflow at `.github/workflows/deploy.yml`, source = "GitHub Actions" (not "Deploy from branch")
- DNS propagation can take 5 min to a few hours after registrar changes

**Source:**
- `github.com/mickidymick/personal-website` (main branch)
- Local working copy: `/home/zach/projects/personal-website`

**Sister project for sourcing yed visuals:**
- `/home/zach/projects/your-editor.org` — Brandon's yed website. Asset images live in `assets/images/`. Discord invite: `https://discord.gg/cx3JFJ2gNU`. yed core: `github.com/kammerdienerb/yed`.
