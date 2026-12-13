# drsantoshkumar.com Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the MUI portfolio with a custom, recruiter-focused single-page site plus a Markdown blog, per the approved design.

**Architecture:** React 19 + Vite SPA. All copy lives in `src/content/site.js`; components only render it. `react-router-dom` serves `/`, `/blog`, `/blog/:slug`, and a 404. Blog posts are Markdown files in `src/content/blog/`, loaded at build time with `import.meta.glob` and rendered with `marked`. Plain CSS with custom properties; no UI library.

**Tech Stack:** React 19, Vite 6, react-router-dom 7, marked, Vitest + @testing-library/react + jsdom, Netlify.

**Spec:** `docs/superpowers/specs/2026-12-12-site-redesign-design.md`

## Global Constraints
- British English throughout.
- Never the bare word "Actuary" as a title; always "Actuarial …".
- Headline exactly: "Business-led Actuarial Professional" / "Health & Life Insurance Strategist · Clinician".
- Experience: "7 yrs health & accident insurance". Never "10+".
- Auto-adjudication turnaround: "190 ms". Never "119".
- "3,000" / "3000" hospitals appears nowhere.
- "trainee dental nurse" appears nowhere.
- No CV file or download link. Contact line: "For my CV, please get in touch".
- Testimonials: exactly Dr S. Guru Mageswaran and Dr U. Hari Hara Sudan.
- Business ideas section: `features.businessIdeas = false`; not rendered, not in nav, no route.
- GAD research described without figures or method detail.
- Colours: deep navy primary, red accent. WCAG AA contrast.
- Remove `@mui/*` and `@emotion/*` dependencies.

## Review Focus
1. Visiting an unknown blog slug (`/blog/nope`) → friendly "Post not found" with link back to Blog, not a crash.
2. A blog post with missing/malformed front matter (no date) → still listed, sorted last, title falls back to the filename slug.
3. Refreshing on `/blog/some-post` on Netlify → page loads (SPA redirect in `netlify.toml` kept).
4. Zero blog posts → Blog page shows an empty state ("First posts coming soon").
5. Narrow phone (360px) → no horizontal scroll; nav collapses to a menu button.

---

## File Structure
- `src/content/site.js` — every piece of copy and data (profile, strip, tiles, projects, experience, qualifications, testimonials, clinical, contact, features, seo).
- `src/content/blog/*.md` — blog posts (one sample `welcome.md`, `draft: true` so it is hidden).
- `src/lib/blog.js` — `parseFrontMatter`, `loadPosts`, `getPost`.
- `src/components/Layout.jsx`, `Nav.jsx`, `Footer.jsx`.
- `src/components/home/` — `Hero.jsx`, `LogoBar.jsx`, `Projects.jsx`, `Experience.jsx`, `Qualifications.jsx`, `Testimonials.jsx`, `Clinical.jsx`, `BusinessIdeas.jsx`, `Contact.jsx`.
- `src/pages/HomePage.jsx`, `BlogIndex.jsx`, `BlogPost.jsx`, `NotFound.jsx`.
- `src/styles/` — `tokens.css`, `base.css`, `components.css`.
- `src/App.jsx`, `src/main.jsx` — router.
- `public/references/guru-mageswaran.pdf`, `public/references/hari-hara-sudan.pdf` — split from the Star Health PDF.
- Tests in `src/__tests__/`.
- Delete: old `src/components/sections/*`, `ThemeToggle.jsx`, `Navbar.jsx`, `contexts/`, old `src/content/*.js`, old pages, `App.css`, the three old reference PDFs, `san.pdf`, `public/save-image.html`, `public/favicon.html`.

---

### Task 1: Tooling and test harness

**Files:** Modify `package.json`, `vite.config.js`, `eslint.config.js`; Create `src/test/setup.js`, `src/__tests__/smoke.test.jsx`.

- [ ] Step 1: `npm uninstall @mui/material @mui/icons-material @mui/lab @emotion/react @emotion/styled && npm i marked && npm i -D vitest @testing-library/react @testing-library/jest-dom jsdom`.
- [ ] Step 2: In `vite.config.js` add `test: { environment: 'jsdom', setupFiles: './src/test/setup.js', globals: true }`; add script `"test": "vitest run"`.
- [ ] Step 3: Smoke test renders `<div>ok</div>` and asserts text "ok". Run `npm test` → PASS.
- [ ] Step 4: Commit "chore: drop MUI, add vitest".

### Task 2: Content module

**Files:** Create `src/content/site.js`, `src/__tests__/content.test.js`.

**Produces:** `export const site = { profile, credentials: string[], tiles: {title, items: string[]}[], projects: {id, title, partner?, org?, problem, did, result}[], experience: {org, logo, roles: {title, period?}[], bullets: string[]}[], qualifications: {title, detail}[], testimonials: {name, role, org, quote, pdf}[], clinical: {heading, lines: string[]}, contact: {email, linkedin, location, cvLine}, features: {businessIdeas: boolean}, seo: {title, description, keywords: string[]}, logos: {src, alt}[] }`.

- [ ] Step 1: Write tests:
  - `JSON.stringify(site)` does not match `/3,?000/`, `/10\+/`, `/119 ?ms/i`, `/trainee dental nurse/i`, `/\.pdf/` except under `testimonials`.
  - No title string matches `/\bActuary\b/`.
  - `site.profile.title === 'Business-led Actuarial Professional'`, `site.profile.subtitle === 'Health & Life Insurance Strategist · Clinician'`.
  - `site.credentials` equals `['11 of 13 IFoA exams','MSc Actuarial Management (Distinction)','7 yrs health & accident insurance','Led national teams']`.
  - `site.tiles.map(t=>t.title)` equals `['Technical','Commercial','Clinical','Leadership']`; Technical items include `R, Python, SQL, Excel` and `GLMs, GBMs, GAMs`.
  - `site.projects.map(p=>p.id)` equals `['gad','pmi','auto-adjudication','fraud','provider-pricing']`; auto-adjudication `partner === 'Vitraya Technologies'` and result contains `190 ms`; fraud `partner === 'BCG'`; GAD text has no digits.
  - `site.testimonials.map(t=>t.name)` equals `['Dr S. Guru Mageswaran','Dr U. Hari Hara Sudan']`.
  - `site.features.businessIdeas === false`; `site.contact.cvLine === 'For my CV, please get in touch'`.
- [ ] Step 2: `npm test` → FAIL (module missing).
- [ ] Step 3: Write `site.js` with copy from spec §5–§6 and existing content files (experience bullets: Chola MS, Star Health roles Trainee→Manager→Deputy Head→Division Head/AGM, Vidal Health TPA). Testimonial quotes verbatim from spec §6. Clinical lines: "Bachelor of Dental Surgery (BDS)", "Working as an assistant to dentists and implantologists in the UK", "Working towards UK GDC registration as a dentist". Location: "United Kingdom · Open to London & hybrid roles".
- [ ] Step 4: `npm test` → PASS. Commit "feat: single content source".

### Task 3: Blog loader

**Files:** Create `src/lib/blog.js`, `src/content/blog/welcome.md`, `src/__tests__/blog.test.js`.

**Produces:** `parseFrontMatter(raw: string) => {data: object, body: string}`; `buildPosts(files: Record<string,string>) => Post[]` where `Post = {slug, title, date: string|null, summary, tags: string[], html}` sorted by date desc, null dates last, `draft: true` excluded; `posts: Post[]` (from `import.meta.glob('../content/blog/*.md', {query:'?raw', import:'default', eager:true})`); `getPost(slug) => Post|undefined`.

- [ ] Step 1: Tests: front matter `title/date/summary/tags: [a, b]` parsed; no front matter → `data = {}`, body = raw; `buildPosts` orders 2026-12-01 before 2026-11-01 before undated; undated title falls back to slug `my-post`; draft excluded; `getPost('missing')` undefined.
- [ ] Step 2: Run → FAIL. Step 3: implement (simple `---` block, `key: value` lines, `[a, b]` arrays; `marked.parse` for html). `welcome.md` has `draft: true`.
- [ ] Step 4: Run → PASS. Commit "feat: markdown blog loader".

### Task 4: Layout, routing, nav

**Files:** Create `Layout.jsx`, `Nav.jsx`, `Footer.jsx`, `pages/NotFound.jsx`; Modify `App.jsx`, `main.jsx`; Test `src/__tests__/routing.test.jsx`.

**Produces:** `<App />` with `BrowserRouter`; routes `/` → `HomePage`, `/blog` → `BlogIndex`, `/blog/:slug` → `BlogPost`, `*` → `NotFound`. Nav links: Projects (`/#projects`), Experience, Qualifications, Testimonials, Contact, Blog (`/blog`).

- [ ] Step 1: Tests (MemoryRouter): nav has link "Blog" to `/blog`; no link text matching `/business/i`; `/random` shows "Page not found"; menu button toggles `aria-expanded`.
- [ ] Step 2: FAIL → implement (stub pages ok) → PASS. Commit "feat: router and nav".

### Task 5: Home page sections

**Files:** Create `src/components/home/*`, `pages/HomePage.jsx`; Test `src/__tests__/home.test.jsx`.

**Consumes:** `site` (Task 2).

- [ ] Step 1: Tests: heading "Dr Santosh Kumar Sarangapani"; all four credentials visible; four tiles in order; credentials strip appears before tiles in DOM; five project cards with "Vitraya Technologies" and "BCG"; two testimonial cards, each link `href` ends `.pdf`; text "For my CV, please get in touch"; `mailto:` link; no "Business ideas" heading; buttons "Request my CV" (mailto) and "See projects" (`#projects`).
- [ ] Step 2: FAIL → implement sections in spec §6 order; `BusinessIdeas` returns `null` unless `site.features.businessIdeas` → PASS. Commit "feat: home sections".

### Task 6: Blog pages

**Files:** Create `pages/BlogIndex.jsx`, `pages/BlogPost.jsx`; Test `src/__tests__/blogpages.test.jsx`.

**Consumes:** `posts`, `getPost` (Task 3). Make both pages accept an optional `posts` prop for tests (default = loaded posts).

- [ ] Step 1: Tests: empty list → "First posts coming soon"; two posts → titles in date order linking `/blog/<slug>`; `/blog/nope` → "Post not found" + link "Back to blog"; post page renders html body and formatted date "1 December 2026" (en-GB).
- [ ] Step 2: FAIL → implement → PASS. Commit "feat: blog pages".

### Task 7: Visual design, SEO, assets, cleanup

**Files:** Create `src/styles/*.css`; Modify `index.html`, `public/sitemap.xml`; Create `public/references/*.pdf`; delete files listed under File Structure; Create `BLOG.md` (how to publish a post on github.com).

- [ ] Step 1: Tokens: `--navy:#0B1F3A; --navy-2:#13294B; --red:#C8102E; --red-dark:#A00D25; --ink:#1A1A1A; --muted:#5B6472; --bg:#FFFFFF; --bg-alt:#F5F7FA;` serif headings (Source Serif 4), sans body (Inter), via Google Fonts link. Responsive grid; nav collapses under 760px.
- [ ] Step 2: `index.html`: title "Dr Santosh Kumar Sarangapani — Business-led Actuarial Professional", meta description, OG tags, JSON-LD `Person` (name, jobTitle, alumniOf Bayes/BITS, knowsAbout keyword list from spec §5).
- [ ] Step 3: Split PDF with `qpdf --empty --pages src.pdf 1 -- guru-mageswaran.pdf` and page 2 → `hari-hara-sudan.pdf`.
- [ ] Step 4: Delete old files; `grep -r "@mui" src` → empty. `npm test && npm run lint && npm run build` → all pass.
- [ ] Step 5: Sitemap adds `/blog`. Commit "feat: visual design, SEO, cleanup".

### Task 8: Verification

- [ ] Step 1: `npm run preview`; screenshot `/` at 1280px and 360px, `/blog`, `/blog/nope` with Playwright; check no horizontal scroll at 360px (`document.documentElement.scrollWidth <= 360`).
- [ ] Step 2: Check contrast of red on white and white on navy ≥ 4.5:1.
- [ ] Step 3: Fix anything found; commit.
