# Digital Madhu Consultation Landing Page

A mobile-first Next.js landing page for a free AI marketing consultation.

## Local setup

To create an equivalent fresh shell first:

```bash
npx create-next-app@latest digital-madhu-consultation --typescript --tailwind --eslint --app --src-dir=false --import-alias="@/*"
```

For this completed project, install and run:

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Add your Web3Forms Access Key to the root `.env.local` file:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=YOUR_ACCESS_KEY_HERE
```

Restart `npm run dev` after changing `.env.local`. Variables prefixed with
`NEXT_PUBLIC_` are included in the browser bundle. Web3Forms Access Keys are
designed for client-side forms; do not place private API keys or other secrets
in this variable.

## Content and integrations

- Edit all page copy and integration constants in `lib/content.ts`.
- Add a Vimeo URL to `VIMEO_URL`.
- Add a digits-only WhatsApp number, including country code, to `WHATSAPP_NUMBER`.
- Set `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` in `.env.local` to the Access Key sent to you by Web3Forms.
- Without the key, submission safely fails and the visitor remains on the form.

## Verify Web3Forms delivery

1. Make sure the email address connected to the Access Key has been verified.
2. Restart the development server after adding the key.
3. Submit the form using a real email address you control.
4. Confirm that the browser reaches `/thank-you` only after Web3Forms accepts the submission.
5. Check the inbox connected to Web3Forms for the subject `New Free Marketing Consultation Request`.
6. If it does not arrive, check Spam/Promotions and confirm the Access Key belongs to the intended email address.

For production, submit one additional test from the deployed domain. Web3Forms
also recommends domain restrictions and spam protection when a form is public.

## Deploy to Vercel

1. Push the project to a Git repository.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Keep the detected Next.js build settings.
4. Add `NEXT_PUBLIC_SITE_URL` with the production URL.
5. Add `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` with your Web3Forms Access Key.
6. Deploy, then test a real submission and the `/thank-you` page.

## Pre-launch checklist

- Confirm the final logo in `public/logo.png`.
- Add `VIMEO_URL` and `WHATSAPP_NUMBER` in `lib/content.ts`.
- Add and test `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` locally and on Vercel.
- Replace the placeholder `public/og-image.png` with a 1200×630 image.
- Test at 320px, 375px, 390px, and 430px.
- Run Lighthouse and aim for 90+ on mobile.
