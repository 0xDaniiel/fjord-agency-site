# Fjord — Agency Website

A modern, bilingual marketing website for a digital agency offering web development, mobile app development, and digital advertising services.

## Features

- **Bilingual** — Full English/Swedish support via `next-intl`, including translated CMS content
- **Custom design system** — Tailwind CSS with a branded color palette and typography (Poppins + Inter)
- **Animated UI** — Framer Motion throughout, including a 3D animated hero section
- **Headless CMS** — Sanity Studio (embedded at `/keel`) for managing Services, Case Studies, Pricing, and Testimonials without touching code
- **Contact form** — Validated with Zod + React Hook Form, sends email via Resend
- **Fully responsive** — Mobile-first design across every page

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animation**: [Framer Motion](https://www.framer.com/motion/)
- **CMS**: [Sanity](https://www.sanity.io/)
- **i18n**: [next-intl](https://next-intl.dev/)
- **Forms**: React Hook Form + Zod
- **Email**: [Resend](https://resend.com/)
- **UI Components**: shadcn/ui (Base UI)

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see the site, and [http://localhost:3000/keel](http://localhost:3000/keel) for the CMS.

## Environment Variables

Create a `.env.local` file with:
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=
RESEND_API_KEY=

## Project Structure

src/
app/
[locale]/(site)/ # Public-facing pages (EN/SV)
keel/ # Sanity Studio
api/ # API routes (contact form)
components/ # Reusable UI components
sanity/ # Sanity schemas, queries, client config
i18n/ # next-intl routing config
messages/ # Translation files (en.json, sv.json)
