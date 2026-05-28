# Elina Sargsyan — PM Portfolio

Built with **Next.js 14 + Tailwind CSS**. Designed for speed, polish, and impact.

## Stack
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Fonts**: Playfair Display (display) + DM Sans (body) + DM Mono (mono)
- **Deployment**: Vercel (recommended) or any Node.js host

---

## Quick Start

```bash
# Install dependencies
npm install

# Run locally
npm run dev
# → http://localhost:3000

# Build for production
npm run build
npm start
```

---

## Deploy to Vercel (recommended — free)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy (follow prompts)
vercel

# Or connect GitHub repo at vercel.com → instant deploys on push
```

## Deploy to Netlify

```bash
npm run build
# Upload the .next folder or connect GitHub repo at netlify.com
```

---

## Customization Checklist

### 1. Replace placeholder content
- `components/Hero.tsx` — update stats (years, metric improvement, shipped products count)
- `components/Work.tsx` — replace with your real case studies + metrics
- `components/About.tsx` — update timeline with your actual companies/roles
- `components/Writing.tsx` — add your real articles or teardowns
- `components/Testimonials.tsx` — add real quotes from colleagues
- `components/Contact.tsx` — replace `elina@example.com` with your real email
- `components/Footer.tsx` — your name is already there

### 2. Update links
Search for `href="#"` and replace with your real URLs:
- LinkedIn profile URL
- GitHub profile URL
- Resume PDF URL (upload to /public/resume.pdf)
- Twitter/X URL

### 3. Add your domain
In `vercel.com` → Project Settings → Domains → add `yourname.com`

### 4. Update metadata
In `app/layout.tsx` → update `metadata` object with your real description.

---

## Structure

```
elina-portfolio/
├── app/
│   ├── layout.tsx      # Root layout + metadata
│   ├── page.tsx        # Main page (assembles all sections)
│   └── globals.css     # Global styles, CSS variables, animations
├── components/
│   ├── Nav.tsx         # Sticky navigation + mobile menu
│   ├── Hero.tsx        # Hero section with stats
│   ├── Work.tsx        # Case studies
│   ├── About.tsx       # Bio + career timeline
│   ├── Skills.tsx      # Skills grid + AI callout
│   ├── Writing.tsx     # Articles / teardowns
│   ├── Testimonials.tsx # Quotes from colleagues
│   ├── Contact.tsx     # CTA + social links
│   └── Footer.tsx      # Footer
└── public/             # Static assets (add your photo here)
```

---

## Performance Notes
- All fonts loaded via Google Fonts with `display=swap`
- Images: add a headshot at `public/headshot.jpg` and use `<Image>` from `next/image`
- Scroll animations use IntersectionObserver (no heavy libs)
- Zero JS dependencies beyond React/Next.js

---

*Built with Claude Code in one day. That's the point.*
