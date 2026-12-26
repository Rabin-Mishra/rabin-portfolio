# Rabin Mishra - Portfolio Website Documentation

## Overview
A highly optimized modern personal portfolio bridging Cloud Engineering, DevOps pipelines, and rapid software deployment. Built with Next.js 15, Sanity CMS, Tailwind CSS, and deployed on Vercel.

**Live URL:** https://rabinmishra.com.np

## Key Features
- 📝 Blog & Project management via Sanity Studio
- 📧 Contact form with email sending (Resend)
- 🖼️ Dynamic Open Graph image generation
- 🔍 SEO optimization (sitemap, robots.txt)
- ⚡ Content updates without redeploys (timed and webhook revalidation)
- 💻 Syntax highlighting for code blocks
- 🐳 Docker support for local containerized testing
- ☁️ One-click Vercel deployment

## Tech Stack
- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS
- **CMS:** Sanity.io (Headless)
- **Deployment:** Vercel
- **Email:** Resend API
- **UI Components:** shadcn/ui + Radix UI
- **Icons:** Lucide React
- **Typography:** @tailwindcss/typography
- **Analytics:** Vercel Analytics
- **TypeScript:** Strict mode
- **Form Handling:** React Hook Form + Zod
- **Syntax Highlighting:** Shiki
- **Docker:** Multi-stage build (`nginx.conf` is a separate template that the image does not use)

## Project Structure
```
├── app/                  # Next.js 15 App router
│   ├── (site)/           # Public pages (/, /about, /projects, /blog)
│   ├── api/              # Contact form, preview mode, Sanity webhook
│   ├── studio/           # Embedded Sanity Studio
│   └── globals.css       # Global styles
├── components/           # Reusable React components
│   ├── ui/               # shadcn/ui primitives
│   ├── home/             # Homepage sections
│   ├── blog/             # Blog-specific components
│   └── contact/          # Contact form components
├── lib/                  # Utilities & constants
│   ├── constants.ts      # Navigation, social links, fallback texts, seed data
│   └── utils.ts          # Helper functions (cn, etc.)
├── sanity/               # Sanity Studio configuration
│   ├── schemas/          # Content schemas (post, project, etc.)
│   └── lib/              # Sanity client & GROQ queries
├── scripts/              # Utility scripts (seed, cleanup)
├── public/               # Static assets
├── .next/                # Next.js build output
├── node_modules/         # Dependencies
├── next.config.ts        # Next.js configuration
├── tailwind.config.ts    # Tailwind CSS configuration
├── docker-compose.yml    # Docker orchestration
├── README.md             # This documentation
├── package.json          # Dependencies & scripts
└── tsconfig.json         # TypeScript configuration
```

## Getting Started (Local Development)

### Prerequisites
- Node.js v20.11.0 or newer
- npm v10.2.0 or newer
- Git
- Docker (optional, for containerized local testing)

### Installation
```bash
# Clone repository
git clone https://github.com/Rabin-Mishra/rabin-portfolio.git
cd rabin-portfolio

# Install dependencies
npm install

# Copy environment example
cp .env.example .env.local
```

### Environment Variables
Create `.env.local` with:
```env
# Sanity
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_READ_TOKEN=your_viewer_token
SANITY_PREVIEW_SECRET=your_long_random_string
SANITY_WEBHOOK_SECRET=your_long_random_string

# Email (Resend)
RESEND_API_KEY=your_resend_key
```

### Development Server
```bash
npm run dev
```
- Website: http://localhost:3000
- Sanity Studio: http://localhost:3000/studio

## Sanity CMS Setup

### Initial Configuration
1. Create project at [sanity.io/manage](https://www.sanity.io/manage)
2. Copy Project ID to `NEXT_PUBLIC_SANITY_PROJECT_ID`
3. Create API Token (Viewer role) → set as `SANITY_API_READ_TOKEN`
4. Dataset: typically `production`

### Data Seeding
For new, empty datasets only. `seed` deletes all posts, projects, categories and authors first; `seed:extended` overwrites the site configuration. Both, and `cleanup`, refuse to run without the confirmation below.
```bash
CONFIRM_DESTRUCTIVE=yes npm run seed -- --dataset=<name>
CONFIRM_DESTRUCTIVE=yes npm run seed:extended -- --dataset=<name>
```

## Deployment

### Vercel (Recommended)
1. Push repository to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add all environment variables from `.env.local`
4. Deploy - automatic builds on main branch pushes

### Docker (Local Testing)
```bash
# Build and run
docker-compose up --build

# Access at http://localhost:3000
# Stop with: docker-compose down
```

## Content Management

### Blog Posts
1. Access Sanity Studio (`/studio`)
2. Navigate to **Posts** → **Create**
3. Fill: Title, Slug (auto-generate), Category, Cover Image, Body
4. Publish → live at once; lists update within about 5 minutes, or at once with the webhook

### Projects
1. In Sanity Studio: **Projects** → **Create**
2. Toggle **Featured** for homepage showcase
3. Same fields as posts (title, slug, etc.)

### Everything else
Work experience, education, certifications, skills, categories, publications and page texts are all edited in Studio. See "Editing Content in Studio" in `README.md`.

## Environment Variables Reference

| Variable | Description | Source |
|----------|-------------|--------|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Sanity Project ID | sanity.io/manage |
| `NEXT_PUBLIC_SANITY_DATASET` | Dataset name (usually production) | sanity.io/manage |
| `SANITY_API_READ_TOKEN` | Viewer token, shows drafts in preview mode | sanity.io/manage → API |
| `SANITY_PREVIEW_SECRET` | Protects preview mode (disabled without it) | Any long random string |
| `SANITY_WEBHOOK_SECRET` | Verifies the Sanity webhook | Same value as in the webhook |
| `SANITY_API_TOKEN` | Editor token for the maintenance scripts | sanity.io/manage → API |
| `SANITY_TOKEN` | Editor token for `npm run seed` only | sanity.io/manage → API |
| `RESEND_API_KEY` | Email sending service key | resend.com → API Keys |
| `CONTACT_FROM_EMAIL` | Optional sender for contact emails | A domain verified in Resend |

## Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run seed` - **Destructive**: replaces posts, projects, categories and authors with samples
- `npm run seed:extended` - **Destructive**: overwrites the site configuration, adds sample entries
- `npm run cleanup` - **Destructive**: deletes all content except publications

## Custom Domain Setup (Cloudflare + Vercel)
1. DNS Records:
   - A record: `@` → `76.76.21.21` (Vercel Anycast IP)
   - CNAME record: `www` → `cname.vercel-dns.com`
2. In Vercel Dashboard:
   - Settings → Domains
   - Add both `yourdomain.com` and `www.yourdomain.com`
   - Wait 5-30 minutes for DNS propagation & SSL

## Implementation Notes
- **Freshness:** Static pages refresh every 5 minutes or through `/api/revalidate`; article and project pages render per request
- **Image Optimization:** Next.js Image with Sanity asset integration
- **Accessibility:** Semantic HTML, ARIA labels, contrast compliance
- **Performance:** Critical CSS, font optimization, minimal JS
- **Security:** Escaped contact emails, an in-memory rate limit, server-validated previews and signed webhooks. HTML posts are not sanitised, so only give Studio access to people you trust

## License
This project is open source and available for inspiration/forking.  
Please respect the personal nature of content (blog posts, projects, etc.) when adapting.

## Support
For issues or questions, visit the GitHub repository issues section.  
Live site: https://rabinmishra.com.np  
Repository: https://github.com/Rabin-Mishra/rabin-portfolio

--- 
*Documentation last updated: December 2026*  
*For the most current information, see the repository's README.md*