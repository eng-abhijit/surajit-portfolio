# Surajit Maity Portfolio

A high-end personal portfolio built with **Next.js 14**, **Tailwind CSS**, and **Framer Motion**. The site is designed to feel premium, responsive, and modern with a dark/light theme, smooth scrolling, animated reveals, and a contact backend.

## Features

- Resume-driven content extracted from the provided PDF
- Hero section with profile image and resume download button
- Animated experience timeline
- Skills section with staggered reveal and marquee-style ticker
- Project cards with hover effects and staggered entry
- Achievement section
- Education and certifications
- Contact form powered by a backend endpoint
- SEO metadata, favicon, and social sharing image
- Dark and light mode toggle
- Lenis smooth momentum scrolling

## Tech Stack

- Next.js 14 App Router
- React 18
- Tailwind CSS
- Framer Motion
- Lenis
- TypeScript

## Project Structure

- `app/` - App Router pages, metadata, API routes, and global styles
- `components/` - Reusable UI sections and animation helpers
- `data/` - Resume content used across the portfolio
- `public/` - Static assets such as the resume PDF and profile image

## Setup

### 1. Install dependencies

```powershell
npm install
```

### 2. Configure environment variables

Create a `.env.local` file in the project root and add the required values.

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Contact form backend: choose one provider
RESEND_API_KEY=
RESEND_FROM_EMAIL=Portfolio Contact <onboarding@resend.dev>
CONTACT_TO_EMAIL=maitysurajit17035@gmail.com

# Or use Formspree instead of Resend
FORMSPREE_ENDPOINT=
```

Notes:

- Use `RESEND_API_KEY` for the recommended email backend.
- If you prefer Formspree, set `FORMSPREE_ENDPOINT` and leave `RESEND_API_KEY` empty.
- The contact form posts to `/api/contact`.

### 3. Run the development server

```powershell
npm run dev
```

Open:

```text
http://localhost:3000
```

### 4. Build for production

```powershell
npm run build
```

### 5. Start the production server

```powershell
npm run start
```

## Scripts

- `npm run dev` - Start the local development server
- `npm run build` - Create a production build
- `npm run start` - Run the production server
- `npm run lint` - Run ESLint checks

## Contact Form Backend

The contact form supports two backend options:

### Resend

Set these variables:

- `RESEND_API_KEY`
- `RESEND_FROM_EMAIL`
- `CONTACT_TO_EMAIL`

### Formspree

Set:

- `FORMSPREE_ENDPOINT`

## Assets

- Profile photo: `public/images/surajit-photo.jpg`
- Resume file: `public/resume/surajit_maity_resume.pdf`

## Notes

- The site uses a client-side Lenis provider for smooth momentum scrolling.
- Reveal animations use Framer Motion and re-trigger on scroll.
- The favicon is generated from the uploaded profile image.

## License

This project is created for personal portfolio use.
