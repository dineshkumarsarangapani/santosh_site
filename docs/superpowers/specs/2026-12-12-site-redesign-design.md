# drsantoshkumar.com — Full Redesign: Design

Date: 12 December 2026
Owner: Dr Santosh Kumar Sarangapani (Sandy)
Repo: dineshkumarsarangapani/santosh_site (React + Vite, hosted on Netlify)

## 1. Intent and the why

The site exists to win interviews for actuarial, pricing, claims-analytics, fraud and
underwriting roles at UK insurers. UK recruiters tend to read "actuary" as "maths graduate".
Sandy is deliberately positioned as the opposite: a **business-led actuarial professional**
who came to actuarial work through running real health insurance operations, with a
clinical (dentistry) background and proven leadership.

Secondary goals: show proof (testimonials, reference letters, qualifications), build a
personal brand, and give his business ideas a modest place.

## 2. Goals, non-goals, anti-goals

**Goals**
- A recruiter understands who Sandy is and why he is different within 10 seconds.
- Every claim is short, measurable and consistent across the site (one source of truth).
- Keywords match UK job ads (titles and skills) so the site reads well to recruiters and search.
- Works well on a phone.
- Sandy (or his brother) can edit text without touching design code.

**Non-goals**
- No contact form backend or analytics setup in this pass.
- No separate dentistry career site.

**Anti-goals (failure even if it "works")**
- Looks like a generic developer/MUI portfolio template.
- Calls him "Actuary" unqualified (UK readers take that to mean FIA). Always "Actuarial …".
- Contradictory numbers (the old site had 10+ vs 7 years, 190 vs 119 ms).
- Walls of paragraphs.
- Detailed or numeric disclosure of the GAD-sponsored dissertation.

## 3. Constraints
- Keep React + Vite + Netlify (domain and hosting unchanged; brother's workflow intact).
- Claude cannot push to the repo yet (Claude GitHub App not installed on the owner's
  account). Work is built and previewed here; delivery is via a branch push once access
  exists, or handed over as files.
- British English throughout.

## 4. Approaches considered
1. **Rebuild in current project, drop Material UI, custom CSS — CHOSEN.** Keeps hosting
   and tooling; removes the template look; lighter and faster on mobile. Costs more design
   work up front.
2. Rebuild keeping Material UI. Fastest, but still reads as a template.
3. New static HTML/CSS single page. Simple, but abandons the existing setup and makes
   future pages clumsy.

Sandy picked option 1.

## 5. What Sandy decided

### Positioning and headline
```
Dr Santosh Kumar Sarangapani
Business-led Actuarial Professional
Health & Life Insurance Strategist · Clinician
```

### Under the headline: strip A, then tiles C
**A — credentials strip (one line):**
11 of 13 IFoA exams · MSc Actuarial Management (Distinction) · 7 yrs health & accident insurance · Led national teams

**C — "What I bring" tiles (four):**
- **Technical:** IFoA 11/13, MSc Distinction; R, Python, SQL, Excel; GLMs, GBMs, GAMs
- **Commercial:** product and pricing strategy, loss-ratio monitoring, demand-gap analysis
- **Clinical:** dentist (BDS); reads claims and medical evidence
- **Leadership:** National Head of Investigations; worked with police, courts and senior management

The old stat line (£12M+ / 3,000+ hospitals / 14% / team leader) is removed from the hero.
**"3,000+ hospitals" is removed from the site entirely.**

### Projects (5 cards: problem → what I did → result)
1. **GAD-sponsored MSc research** — compared two ways of measuring healthy life expectancy
   in England for the Government Actuary's Department. Superficial description only: no
   figures, no method detail.
2. **PMI pricing model** — frequency-severity pricing model for a UK private medical
   insurance product, built in R and Python, calibrated against a real market quote.
3. **Claims auto-adjudication** (Star Health, with **Vitraya Technologies**) — automated
   claims approval; turnaround from hours to **190 ms** at 99.2% accuracy.
4. **Fraud predictive modelling** (Cholamandalam MS, with **BCG**) — AI-driven fraud
   detection; 28% fewer fraudulent claims; savings ~£9.6M (FY23-24) and ~£12.2M (FY24-25).
5. **Provider pricing** (Star Health) — pricing strategy for hospitals and labs; 40% fewer
   payment disputes; at least 14% lower claim severity.

Climate stress test is **not** included.

### Facts fixed
- Experience: **7 years, health & accident insurance** (not "10+").
- Turnaround: **190 ms**.
- Tools: R, Python, SQL, Excel, GLMs, GBMs, GAMs.

### UK job-title keywords (for meta tags and an "Open to" line)
Actuarial Analyst (Health/PMI), Senior Pricing Analyst, Pricing Manager – Health Insurance,
Claims Analytics Manager, Counter Fraud Manager, Fraud Analytics Lead, Medical Underwriting
Manager, Insurance Business Analyst, Health Insurance Product Manager, Provider Network Manager.

## 6. Page structure (single page, anchored nav)
1. **Hero** — photo, name, title lines, strip A, tiles C, buttons: Request my CV (opens email) · See projects · LinkedIn.
2. **Logo bar** — Star Health, Cholamandalam MS, Vidal Health, Bayes, BITS Pilani, IAI, James Lind Institute (existing assets).
3. **Projects** — the five cards above.
4. **Experience** — compact timeline: Cholamandalam MS (National Head of Investigations);
   Star Health (Trainee → Manager → Deputy Head → Division Head / AGM); Vidal Health TPA;
   dental practice. 3–4 measurable bullets per role, drawn from existing content and profile.
5. **Qualifications** — MSc (Distinction), IFoA progress (11/13; remaining CM2, CB3),
   MBA BITS Pilani, BDS, Fellowship Insurance Institute of India, CII certificates (W01, IF7, I11),
   IFoA Health and Care Lifelong Learning Committee (volunteer).
6. **Testimonials** — two only, both from Star Health, both 5 years working together. Both
   letters are in `Professional References Star Health 2 nos.pdf` (page 1 and page 2); split into
   two PDFs so each card downloads its own letter.
   - **Dr S. Guru Mageswaran**, Joint Vice President, Star Health and Allied Insurance (page 1).
     Quote: "He has a natural talent for leadership, analysis and strategic management and he
     always strives to produce the best results." Themes: claims automation, knowledge bot,
     hospital pricing; team player; works well under pressure.
   - **Dr U. Hari Hara Sudan**, Senior General Manager, Star Health and Allied Insurance (page 2).
     Quote: "He has consistently exceeded my expectations and demonstrated exceptional abilities
     in Insurance Analysis, Claims Management and Networking of Hospitals." Themes: leadership,
     strategy, analytics; time-bound projects and management decisions.
   - Not shown: Mr Subbiah M (Chola MS) and Mrinal Sinha (CEO, Vitraya) letters.
   - The current site's quotes are attached to the wrong people; the new site uses the
     attributions above.
7. **Clinical background** — dentistry as background only: BDS; currently working as an assistant
   to dentists and implantologists in the UK; working towards UK GDC registration as a dentist.
   Never say "trainee dental nurse".
8. **Business ideas** — section built but hidden from public view (feature flag off, empty, not in nav).
9. **Contact** — email and LinkedIn. No CV file on the site: the line reads "For my CV, please get in touch" with the contact details.

### Blog (separate page/tab)
- New "Blog" tab in the nav, at its own URL (`/blog`, each post at `/blog/<slug>`).
- Sandy publishes his own writing there. Each post: title, date, short summary, body, optional tags.
- Blog index lists posts newest first; empty state reads well when there are no posts yet.
- **Publishing (Sandy chose option A):** each post is a Markdown file in `src/content/blog/`
  with a small header (title, date, summary, tags). Sandy adds or edits it on github.com and
  Netlify rebuilds the site automatically. A browser writing page (/admin) can be added later.

## 7. Builder's calls (Claude's, correctable)
- **Look (Sandy: include red):** light theme, deep navy primary with a confident red accent
  (buttons, highlights, key numbers),
  generous white space, a serif display face for headings with a clean sans for body.
  Dark-mode toggle dropped for simplicity.
- **Content:** all text in one file `src/content/site.js`; components read only from it.
- **Remove** Material UI and Emotion dependencies, the unused Dentistry/Business pages and
  ThemeToggle once replaced.
- **SEO:** title, meta description, Open Graph tags and JSON-LD `Person` schema with the
  job-title keywords; keep sitemap and robots.
- **Accessibility:** semantic headings, alt text, WCAG AA contrast, keyboard-navigable nav.
- **Location line:** "United Kingdom · Open to London & hybrid roles".

## 8. Open items for Sandy
- Auto-adjudication figure: site uses 190 ms (Sandy); Vitraya CEO's letter says 6-8 hours to
  7.3 ms across 15,000 hospitals. Letter not shown on site, so 190 ms stands unless Sandy changes it.
