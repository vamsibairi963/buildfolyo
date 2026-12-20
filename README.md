This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Dashboard and résumé import

Use Node 24 and run `npm ci` followed by `npm run dev`. For local testing, use a matching Clerk development key pair and a separate development database in the ignored `.env.development.local`. Set `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY` and `MONGODB_URI`, then restart the server. Restart after changing a Mongoose schema too, as development hot reload can retain old models.

On the first development start, Next caches the pinned Clerk browser files from npm in `public/dev-auth` after verifying the package checksum. Clerk still verifies credentials and sessions online. Setting `NEXT_PUBLIC_CLERK_JS_URL` overrides this local default. Production uses the usual Clerk settings.

Open [Profile](http://localhost:3000/dashboard?tab=profile) after signing in. The dashboard and builder share the same portfolio record. Saving changes can update the public page immediately. The private section is available only in the authenticated profile editor. Old portfolios can use the new optional fields without a backfill.

The importer reads PDF, DOCX, TXT, PNG, JPEG and WebP in the browser. Files can be up to 10 MB and PDFs can have up to 12 pages. Recognition targets English resumes. Review the proposed fields before saving, especially for scans and unusual layouts. A pasted text version can be used if the document cannot be read.

The npm dev and build scripts prepare local PDF and OCR assets in `public/resume-tools`. If starting Next directly, run `node scripts/resume-assets.mjs` first. Run `npm test` for parsing, import and public field projection tests, then `npm run lint -- --max-warnings 0` and `npm run build`.
