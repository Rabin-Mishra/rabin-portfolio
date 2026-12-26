# Rabin Mishra — Portfolio Website

A highly optimized modern personal portfolio seamlessly bridging the divide between Cloud Engineering, DevOps pipelines, and rapid Software deployment.

![Next.js](https://img.shields.io/badge/next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/tailwind_css-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Sanity](https://img.shields.io/badge/sanity.io-F03E2F?style=for-the-badge&logo=sanity&logoColor=white)
![Vercel](https://img.shields.io/badge/vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)
![Docker](https://img.shields.io/badge/docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)

**Live URL:** [https://rabinmishra.com.np](https://rabinmishra.com.np)

## Prerequisites

- **Node.js**: v20 or newer
- **npm**: v10 or newer 
- **Docker**: Optional, for containerized local spinups
- **Git**: For version control

## Quick Start (Local Development)

1. **Clone the repository**
   ```bash
   git clone https://github.com/Rabin-Mishra/rabin-portfolio.git
   cd rabin-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Sanity CMS**
   ```bash
   # Initialize a new Sanity instance (optional, since it's embedded)
   npm create sanity@latest
   ```
   *Skip initializing if you are using the embedded `sanity/` Studio dir within the repo.*

4. **Prepare Environment Variables**
   ```bash
   cp .env.example .env.local
   ```
   Fill in your `.env.local` strictly according to the reference section below.

5. **Start Development Server**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` locally. `http://localhost:3000/studio` accesses the local Sanity CMS interface.

## Sanity Setup

1. Create a project at [sanity.io/manage](https://www.sanity.io/manage)
2. Copy your **Project ID** from the dashboard into `.env.local` (`NEXT_PUBLIC_SANITY_PROJECT_ID`)
3. Create an **API token (Editor role)** from API settings and place it in `.env.local` (`SANITY_API_TOKEN`)
4. **Seed the Database (new, empty datasets only):**
   ```bash
   CONFIRM_DESTRUCTIVE=yes npm run seed -- --dataset=<name>
   ```
   > **Warning:** `seed` deletes all posts, projects, categories and authors first, `seed:extended` overwrites the site configuration, and `cleanup` deletes nearly everything. All three refuse to run without the confirmation and an explicit dataset.
5. **Deploy the Studio:** (To make it publicly accessible on Vercel via `/studio`, it builds automatically. If deploying Sanity independently, run `npx sanity deploy`).

## Vercel Deployment

1. Push your repository to GitHub (`github.com/Rabin-Mishra`).
2. Log into [Vercel](https://vercel.com) and click **"Add New..." > "Project"**.
3. Import your GitHub repository.
4. Expand the **Environment Variables** tab and paste all contents from `.env.local`.
5. Click **Deploy**. Vercel will now automatically redeploy the site on every commit pushed to the `main` branch.

## Custom Domain Setup (rabinmishra.com.np)

If you use Cloudflare for DNS management, apply these exact records:
- **A record:** Name: `@` → Target: `76.76.21.21` (Vercel Anycast IP)
- **CNAME record:** Name: `www` → Target: `cname.vercel-dns.com`

**In the Vercel Dashboard:**
1. Navigate to Settings → Domains.
2. Add both `rabinmishra.com.np` and `www.rabinmishra.com.np`.
3. Wait generally 5–30 minutes for DNS propagation and automatic SSL provisioning.

## Docker Local Run

For testing the production build behavior exactly as it would run on a Linux server:

1. Validate your `.env.local` is present in your root directory.
2. Build and spin up the multi-stage images via Compose:
   ```bash
   docker-compose up --build
   ```
3. Access at `http://localhost:3000`. Stop securely utilizing `docker-compose down`.

## Adding New Blog Posts

1. Navigate to your deployed Studio (e.g., `https://rabinmishra.com.np/studio`) or run locally.
2. Click **"Posts"** on the left pane, then click **"Create"**.
3. Fill out the `Title`, `Slug` (Click "Generate"), select a `Category`, add a `Cover Image`, and write your `Body` utilizing Portable Text blocks, inline images, and code snippets. Alternatively, upload a full HTML file and leave the `Body` empty.
4. Hit **Publish**. The article is live immediately. The blog list and home page follow at once with the Sanity webhook, or within about 5 minutes without it.

## Migrate Older Markdown Posts

If an older blog post body was saved as raw Markdown instead of Portable Text, run this once after pulling the latest code:

```bash
npm run migrate:posts
```

The script reads posts that still look like Markdown, converts them into Portable Text blocks, and patches them back into Sanity. It requires `SANITY_API_TOKEN` in `.env.local`.

## Adding New Projects

The flow mirrors Blog Posts seamlessly. Navigate via Sanity Studio to **"Projects"** → Create. Toggle the `Featured` boolean logic if you want the project displayed as paramount on your `/projects` page.

## Editing Content in Studio

Open `/studio`, edit a document and press **Publish**. The site updates by itself: straight away once the Sanity webhook is set up (`/api/revalidate`), otherwise within about 5 minutes. Blog posts and project pages always show the latest version. No code change or redeploy is needed.

| Document type | What it controls |
| :--- | :--- |
| **Site Configuration** | Name, bio, contact details, profile photo, resume, hero roles, terminal lines and stats. Also the headings and intros of every page and section, the tiles on the Blog and Publications pages, the author card, the search description of each page, the Credly link and the social sharing image. Fields are grouped by page, and an empty field keeps the built-in text |
| **Work Experience** | The Work Experience section on `/about`: role, company, dates, location, logo, website and tech badges. In the description, start a line with `•` or `-` for a bullet point |
| **Education** | The Education timeline on `/about`, including logo and website |
| **Certification** | The certification cards and their count on `/about` |
| **Skill** | Skills on `/about` and the technology logos on the home page |
| **Project** | `/projects` and the project pages. **Featured** also shows it on the home page |
| **Post** | Blog articles, written in the editor or uploaded as an HTML file |
| **Category** | The blog filter buttons and badges |
| **Publication** | `/publications`. **Featured** also shows it on the home page |

- **Order:** work experience is sorted newest first. A **Display Order** number overrides that: numbered entries come first, lowest number at the top.
- **Logos:** upload an image to the logo field and fill in its alt text, which is required. Without a logo, the initials are shown.
- **Categories:** a button appears once a category has at least one published post. Optionally set a display order, a description (shown above the posts) and a colour, as a hex code such as `#166534`.

## Environment Variables Reference

| Variable | Description | Where to acquire |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Your unique Sanity Project ID string. | sanity.io/manage → Project Settings |
| `NEXT_PUBLIC_SANITY_DATASET` | Datastore specifier. Generally just `production`. | sanity.io/manage → Datasets |
| `SANITY_API_TOKEN` | Editor token for `seed:extended`, `cleanup` and `migrate:posts`. Not needed by the website if `SANITY_API_READ_TOKEN` is set. | sanity.io/manage → API → Add Token (Editor) |
| `SANITY_TOKEN` | Editor token, used by `npm run seed` only. | sanity.io/manage → API → Add Token (Editor) |
| `SANITY_API_READ_TOKEN` | Lets the server show drafts in preview mode. | sanity.io/manage → API → Add Token (Viewer) |
| `SANITY_PREVIEW_SECRET` | Protects preview mode, which is disabled without it. | Any long random string |
| `SANITY_WEBHOOK_SECRET` | Verifies the Sanity webhook that refreshes the site. | Any long random string, same as in the webhook |
| `RESEND_API_KEY` | Sends the contact form emails. | resend.com → API Keys → Create Key |
| `CONTACT_FROM_EMAIL` | Optional sender for contact emails. Defaults to Resend's test sender. | A domain verified in Resend |

## Project Structure

```
├── app/                  # Next.js 15 App router structure
│   ├── (site)/           # Site pages (/about, /projects, /blog)
│   ├── api/              # Serverless backend APIs
│   ├── studio/           # Embedded Sanity Studio
│   └── globals.css       # Core design system values
├── components/           # Reusable modular React components
│   ├── ui/               # shadcn/ui generic primitives
│   ├── home/             # Dedicated home sections
│   ├── blog/             # Complex localized blog primitives
│   └── contact/          # Client-bound reactive forms
├── lib/                  # Generic utilities and schemas
│   ├── constants.ts      # Navigation, social links, fallback texts, seed data
│   └── utils.ts          # Generic system utilities (Tailwind merges)
├── sanity/               # Headless CMS Core Directory
│   ├── schemas/          # Content types shown in Studio
│   └── lib/              # Client SDK binding and GROQ queries
├── scripts/              # Cleanup and migration scripts
├── tailwind.config.ts    # Deep CSS theme configuration
└── docker-compose.yml    # Enterprise application orchestration
```
