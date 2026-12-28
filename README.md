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

## Static image pipeline

The product catalog, nutrition-label photos, recipes and category artwork keep
their original paths and source files in Git. Before `npm run dev` or
`npm run build`, the image preparation script produces responsive WebP assets
in the ignored `public/static-images-v1/` directory. Next.js's custom image
loader requests these files directly; it does not call Vercel's on-demand
image optimization endpoint.

- Product, recipe and category images use 96, 256, 480, 768 and 1440px widths
  (never enlarged beyond their original width).
- Nutrition-label photos use generated thumbnails and their original file for
  larger views to preserve small print.
- Vercel's disposable build checkout also compacts large legacy source files
  in their original encoding. Git originals, data paths and label photos are
  unchanged.
- Generated variants are cached by content hash under `.next/cache/`.
- If image generation needs to be run manually, use `npm run prepare:images`.
  Running `next build` directly skips npm's prebuild preparation.
