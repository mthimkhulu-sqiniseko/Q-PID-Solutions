# QPID Solutions

Production-ready Next.js foundation for QPID Solutions’ technology engineering website.

## Local development

1. Copy `.env.example` to `.env.local` and add Supabase credentials when the contact form is ready to be connected.
2. Create a `contact_enquiries` table in Supabase with `name`, `email`, `company`, `message`, and timestamp columns.
3. Install packages with `npm install`, then run `npm run dev`.

## Technology

Next.js 15, React 19, TypeScript, Tailwind CSS, Framer Motion, React Hook Form, Zod, Supabase, GSAP, Lenis, Lucide React and class-variance-authority.

The hero asset was generated specifically for this project and is stored at `public/images/qpid-hero-infrastructure.png`.
