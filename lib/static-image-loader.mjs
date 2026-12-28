"use client";
import { staticImageUrl } from "./static-image-paths.mjs";

// Images have already been resized/encoded by prepare-static-images.mjs.
// Returning a public asset URL avoids Vercel's /_next/image endpoint.
export default function staticImageLoader({ src, width }) {
  return staticImageUrl(src, width);
}
