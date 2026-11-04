# Arif Hossen Portfolio

Responsive portfolio built with Next.js, TypeScript, GSAP, Lenis, and Framer Motion.

## Run locally

1. Install dependencies:
	npm install
2. Start dev server:
	npm run dev

## Contact form email setup (Resend)

Create a `.env.local` file with:

- `RESEND_API_KEY=your_resend_api_key`
- `RESEND_FROM_EMAIL=Portfolio Contact <onboarding@resend.dev>`
- `CONTACT_TO_EMAIL=tanvir01tec@gmail.com`

The contact form posts to `app/api/contact/route.ts` and sends a real email via Resend.

## Main assets in use

- Profile photo: public/nanobana-generated-image.jpg
- Logo: public/logo.png
- Resume download: public/Arif-Hossen-Resume.pdf
- Project visuals: public/projects/
