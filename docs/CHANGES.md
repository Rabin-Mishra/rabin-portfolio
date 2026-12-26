# Changes on `feat/portfolio-redesign`

Nothing has been pushed, merged or deployed, and nothing was written to Sanity.

## What you must do yourself

### In Studio (after this branch is deployed)

1. **Upload logos** to these Work Experience entries (field *Company Logo*, then *Alt text*). They show initials until then.

   | Entry | Logo to upload | Suggested alt text |
   |---|---|---|
   | Lecturer | Cosmos College of Management and Technology | Cosmos College of Management and Technology logo |
   | Junior DevOps Engineer | Griffity Studios | Griffity Studios logo |
   | Cloud Apprentice | TekBay Digital | TekBay Digital logo |

2. **Add alt text to the two Education logos.** Both logos are already in Sanity, so nothing needs uploading. Alt text is now required, so Studio will not publish further edits to these entries until it is filled in.

   | Entry | Suggested alt text |
   |---|---|
   | Pokhara University | Pokhara University logo |
   | Kathmandu Model Secondary School | Kathmandu Model College logo |

3. **Optional fields:** website URL (both types), location and display order (Work Experience), and the page texts in Site Configuration: headings, intros, tiles, author card and search descriptions, grouped by page. Empty fields keep the current text.
4. **Homepage Stats Counters** (Site Configuration > Home page): the built-in "18+ Certifications" shows until you fill this in, while `/about` says 19.
5. **Social image** (*Open Graph Image Fallback* under *SEO & sharing*): optional. Upload at least 1200 x 630 pixels; other shapes are cropped to that.
6. **Categories:** set *Display Order*, *Description* and, if you like, *Color* (a hex code). Only SadServers and Linux Recovery have a colour today. Without an order the buttons are alphabetical.

### In Vercel (Settings > Environment Variables, then redeploy)

| Variable | Needed? | Value |
|---|---|---|
| `SANITY_WEBHOOK_SECRET` | For instant updates | A long random string, e.g. from `openssl rand -hex 32` |
| `SANITY_API_READ_TOKEN` | For the Studio Preview tab | A **Viewer** token from sanity.io/manage > API > Tokens. Not needed if `SANITY_API_TOKEN` is already set in Vercel, but a Viewer token is safer |
| `CONTACT_FROM_EMAIL` | Optional | e.g. `Portfolio Contact <contact@rabinmishra.com.np>`, once the domain is verified in Resend |

### Create the Sanity webhook

Deploy first, with `SANITY_WEBHOOK_SECRET` set. Then go to sanity.io/manage > the project > **API** > **Webhooks** > **Create webhook**:

| Setting | Value |
|---|---|
| Name | Refresh website |
| URL | `https://rabinmishra.com.np/api/revalidate` |
| Dataset | `production` |
| Trigger on | Create, Update, Delete |
| Filter | `_type in ["post","project","category","education","workExperience","certification","skill","siteConfig","publication"]` |
| Projection | `{_id, _type}` |
| HTTP method | POST |
| Drafts and versions | Off |
| Secret | The same value as `SANITY_WEBHOOK_SECRET` |

To test it, publish a small edit and check the attempts log: `200` is right, `401` means the secrets differ. Until the webhook exists, pages refresh within about 5 minutes.

## What changed

| Area | Change | Why |
|---|---|---|
| **A1** Work Experience | New section on `/about` between Skills and Education. Newest first; an optional display order overrides that. Bullet lines become a real list. Hidden when there are no entries | The entries were in Sanity but never shown |
| **A2** Logos | Work Experience gets logo, website and location. Education gets alt text and website. Initials in a circle when there is no logo or it fails to load | Editable in Studio |
| **A3** About page | Dates like "Jul 2021 – Aug 2025". Headings, intros and the Credly link come from Site Configuration, with the current text as fallback. The certification count is computed. Site Configuration is grouped by page | No hard-coded text in those places |
| **A4** Blog categories | Buttons come from Sanity, with post counts, optional order, description and colour | The old list was hard-coded and mostly matched nothing |
| **A5** Studio | List previews with dates, logos or colour, plus sort options | Easier to use |
| **B1** Preview | The hard-coded secret is gone. `/api/draft/preview` returns 401 unless `SANITY_PREVIEW_SECRET` is set and matches (constant time), or the Studio sends a one-hour secret made with `@sanity/preview-url-secret` that the server validates | The old secret was public |
| **B2** Contact form | Visitor text is escaped in the email, the Resend client is created per request, and the sender is configurable. Recipient and default sender are unchanged | Security, and builds without the key |
| **B3** Scripts | `seed`, `seed:extended` and `cleanup` need `CONFIRM_DESTRUCTIVE=yes` and `--dataset=<name>`, and print what they would delete | They targeted production without asking |
| **C1** Freshness | `revalidate = 300` on the static pages and sitemap; signed webhook at `/api/revalidate` | Edits needed a rebuild |
| **C2** SEO | One canonical URL per page, no repeated names in titles, `/og` or the CMS image for sharing, all projects and `/publications` in the sitemap, a working JSON-LD logo | Section 11 of the analysis |
| **C3** CI | One job: install, lint, type-check, build. Minimal ESLint config; one apostrophe fixed | CI failed on every push, and Vercel already deploys |
| **C4** Docs | README, DOCUMENTATION, `.env.example` and `.gitignore` corrected | Section 17 of the analysis |

### Dependencies

- `next` 15.2.8 to **15.5.31** (same major version). `npm audit` reported critical advisories, including remote code execution in the image optimiser.
- `@sanity/preview-url-secret` 1.6.21 is now a direct dependency. It was already installed through `next-sanity`.

### Follow-up: the remaining text and the untested behaviours

Updated with every commit. All new fields are optional, live in **Site Configuration** and fall back to the current text.

| Commit | Change | Verified by |
|---|---|---|
| Home page headings | *Home page* group: heading and intro for Technologies, Featured projects, Latest posts and Featured publications | Type-check, lint, build; page text identical to before |
| Publications and blog headers | *Publications page* group: label, title, description and two tiles. *Blog page* group: label and two tiles | Same checks; page text identical |
| Author card | *Blog page* group: label, role and short bio. Name, GitHub and LinkedIn now come from Site Configuration; the LinkedIn link was an older hard-coded address | Same checks; card compared with the previous version, only the LinkedIn address differs |
| Search descriptions | One field per page, shown in that page's group and under *SEO & sharing*. The existing *Meta Description* field, which nothing used, now sets the social sharing text | Same checks; titles and meta tags identical |
| Clearer Studio section names | The collapsible sections now start with the page name | Schema has no problems; Site Configuration opened in Studio (simulated sign-in, writes blocked) shows all new fields |
| Card text and tags | Project and blog cards (list pages, home page and related articles): descriptions stop after exactly 3 whole lines, project titles after 2. The large first post on `/blog` also shows 3 description lines, but keeps its full title. Blog tags are separate chips, at most 4 plus "+N"; tags stored as one comma-separated text are split for display only. Hover text shows the full title, description or tag | Type-check, lint, build; every card on `/projects`, `/blog` and `/` measured in Chrome at 375, 640, 768, 1024, 1280 and 1440 px: whole lines, equal heights and aligned footers per row, no sideways scrolling. The site has no dark mode, so light only |

The four behaviours that were untested, checked on the production build. A local server answered the site's own queries from a copy of the public content with the changes below; Sanity was not contacted.

| Behaviour | Result |
|---|---|
| Work Experience display order | Giving the oldest job order 1 moves it to the top; the others stay newest first. Without numbers: newest first |
| Category display order | SadServers 1 and System Design 2 come first, the rest alphabetically. Without numbers: alphabetical |
| Category description | Shown between the buttons and the posts at 375 px and 1280 px, line breaks kept, no sideways scrolling. Also shown when a search finds nothing; not shown for All or other categories |
| No Work Experience entries | The whole section disappears; the rest of `/about` is unaffected |
| Custom social image | Used for Open Graph and Twitter on all six main pages and a blog post, at 1200 x 630, and the image loads. `/og` is used when it is empty |
| Every new text field | All 41 editable texts (28 page texts, 13 from the About page and site description) reached the site when filled in |


## Decisions

- **Education logos were not static files.** They already came from Sanity (`institutionLogo`), so I kept that field instead of adding a second one. No static fallback was needed.
- **Category URLs.** The old filter compared titles, so buttons still put the title in the URL. The slug now works too, e.g. `/blog?category=linux-recovery`.
- **Colours must be hex codes.** The old hint also allowed Tailwind class names, but those cannot work when they come from the CMS. No current category uses one. Text on the colour switches between dark and white so it stays readable.
- **Preview has an off switch.** If `SANITY_PREVIEW_SECRET` is missing, the Studio Preview tab is off as well. Opening that tab stores a small, expiring `sanity.previewUrlSecret` document in your dataset, which is how Sanity's tool works.
- **Exit Preview link.** Next.js could prefetch it and so switch preview off by itself. Prefetching is now disabled there.
- **The webhook refreshes the whole site**, because most document types appear on several pages.
- **Rate limit (3 messages per hour per IP)** is still in memory. It resets on each deploy or cold start and is not shared between Vercel instances, so it is not a hard limit.
- **No data migration is needed.** All schema changes add optional fields.

## Verification

Every code commit passed `npx tsc --noEmit` and `RESEND_API_KEY=re_dummy npm run build`. The final run on the finished branch passed type-check, build and lint.

| Check | Result |
|---|---|
| `/about` Work Experience | 3 entries, newest first: Lecturer (Nov 2026 – Present), Cloud Apprentice (Jun – Aug 2026), Junior DevOps Engineer (Sep 2025 – May 2026). The Cosmos College bullets are one list of 4 items |
| `/about` Education | Jul 2021 – Aug 2025 and Jun 2019 – Apr 2021; both logos load |
| `/blog` buttons | All 17, AWS 8, DevOps 3, Linux Recovery 1, SadServers 3, System Design 2 |
| `/blog?category=sadservers` | Exactly the three SadServers posts; clicking the button gives the same |
| New category without a code change | Passed against a local stand-in for Sanity: a new category and post appeared after one signed webhook call, with no rebuild |
| Webhook signatures | Missing, wrong, malformed or tampered signature, or no secret configured: 401. Valid: 200 |
| Canonical URLs | Correct on `/about`, `/blog`, a blog post and every other page type |
| Sitemap | 30 unique URLs, including 7 projects and `/publications` |
| `/api/draft/preview` | 401 with no secret, a wrong one, the old hard-coded one, or no variable set. A correct secret redirects to the draft |
| `/studio` | Loads, no schema errors. The new fields, groups and previews appear in Work Experience, Education, Category and Site Configuration |
| Contact form | HTML in every field arrives escaped (checked with an intercepted request; no email was sent) |
| Layout at 375 px and 1280 px | No sideways scrolling: home page and a blog post at 375 px, `/about` and `/blog` at both sizes. Screenshots of Work Experience, Education and the blog list looked right |
| CI steps | `npm ci`, lint, type-check and build passed in a fresh clone (on Node 26; CI uses Node 20) |

### Not verified

- **Studio while really signed in.** I have no login, so I opened the forms with a simulated sign-in and all writes blocked. Please open one entry and publish an edit.
- **The Studio Preview tab end to end.** It needs a real editor session and token. The server check was tested with a simulated Sanity answer.
- **The real webhook** and real delivery of a contact email.
- **The scripts themselves**, as instructed. Only their confirmation check was tested.

Two things you may notice: `next lint` prints a deprecation notice (it is removed in Next.js 16), and lint gives one harmless warning about an `<img>` tag on the home page.

## Recommendations (not done)

- **Tags stored without commas:** five posts have all their tags as one text separated only by spaces, so they cannot be split safely and show as one shortened chip. In Studio, enter them as separate tags: AWS Authentication & Secure Access, AWS IAM Policy Structure & Elements, AWS IAM Policies & Permissions Evaluation, AWS Security Principles, and API Design.
- **Tech stack of the Personal Portfolio project** is one comma-separated text, so it shows as one long chip. Enter each technology separately in Studio.
- **Text that is still in the code:** browser-tab titles, menu and button labels, form labels, certification tab names, the byline in article headers and the footer line.
- **Author card:** no published post shows it today, because all 17 are full HTML documents, which skip it. It appears on posts written in the editor.
- **Colour classes that do nothing.** Tailwind classes such as `bg-primary/10` and `bg-surface-2` produce no CSS here, so some intended tints are missing across the site.
- **`dist/` folder:** remove this committed build output. It still contains the old preview secret, which no longer works unless `SANITY_PREVIEW_SECRET` was set to that same value.
- **Other `npm audit` findings:** 66 remain. The 3 critical ones (`cross-spawn`, `decompress`, `vite`) come in through Sanity's command-line and build tools. `npm audit fix` can resolve some of them; others need major upgrades (Sanity, Resend, Zod).
- **HTML posts:** harden the iframe sandbox (`allow-scripts` together with `allow-same-origin` gives little isolation).
- **`npm run migrate:posts`** also writes to Sanity without a confirmation step.
- **`www.rabinmishra.com.np`** had a certificate error at the time of the analysis; check it in the Vercel domain settings.
- **Also:** a missing favicon (`/favicon.ico` returns 404), Docker and nginx problems, dark mode, and unused packages and components.

## Commits

`git log --oneline main..HEAD`, newest first, before the last commit:

```
3b53d5e feat(seo): make page search descriptions editable in Studio
0accfda feat(blog): make the author card editable in Studio
5cc5ed2 feat: make the Publications header and blog tiles editable in Studio
562487c feat(home): make section headings and intros editable in Studio
a221e45 docs: add CHANGES.md with verification results and manual steps
10008ec fix(ui): keep category buttons inside the mobile layout and stop cropping wide logos
39db236 docs: correct README and DOCUMENTATION and explain editing content in Studio
8c9a161 ci: run checks only and add a minimal ESLint config
d0a0efa fix(seo): per-page canonicals, clean titles, social images and a complete sitemap
685677f feat: refresh pages from Sanity every 5 minutes and on a signed webhook
76553bb feat(blog): build category filter from Sanity
bf7f63f feat(about): make section headings, intros and the Credly link editable in Studio
3f49432 feat(about): show work experience from Sanity
902bf58 feat(about): format education dates and make logos fully Studio-managed
ee6208d fix(security): remove hard-coded preview secret and validate previews on the server
2ad84d5 fix(scripts): make seed, seed:extended and cleanup refuse to run without confirmation
0b75d36 fix(contact): escape visitor input, create Resend client per request, configurable sender
5b38015 fix(deps): update next 15.2.8 -> 15.5.31 for critical security advisories
e92b226 chore: clean leftover shell text from .gitignore and ignore docs/ANALYSIS.md
```
