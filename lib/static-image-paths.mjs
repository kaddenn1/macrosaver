// Shared by Next.js and the build-time image generator. These are the only
// widths that the browser will request from our static image loader.
export const imageSizes = [96, 256];
export const deviceSizes = [480, 768, 1440];
export const staticWidths = [...imageSizes, ...deviceSizes];
export const generatedDirectory = "static-images-v1";
export const sourceDirectories = ["products", "categories", "recipes"];
export const rootImages = ["logo.png"];

const rasterExtension = /\.(?:png|jpe?g|webp|avif)$/i;

export function isStaticImagePath(src) {
  if (typeof src !== "string" || !src.startsWith("/") || src.startsWith("//") || !rasterExtension.test(src)) return false;
  const segments = src.slice(1).split("/");
  if (segments.some(segment => !segment || segment === "." || segment === ".." || /[?#\\]/.test(segment))) return false;
  return segments.length === 1
    ? rootImages.includes(segments[0])
    : sourceDirectories.includes(segments[0]);
}

export function generatedWidthsFor(src) {
  // Nutrition-label originals are already optimized and retain fine print.
  // Reuse the original for medium/large views and only generate thumbnails.
  return src.startsWith("/products/labels/") ? imageSizes : staticWidths;
}

export function staticImageRelativePath(src, width) {
  const selected = staticWidths.find(candidate => candidate >= width) ?? staticWidths.at(-1);
  if (!generatedWidthsFor(src).includes(selected)) return src.slice(1);
  return `${generatedDirectory}/${selected}/${src.slice(1)}.webp`;
}

export function staticImageUrl(src, width) {
  if (!isStaticImagePath(src)) return src;
  return "/" + staticImageRelativePath(src, width).split("/").map(encodeURIComponent).join("/");
}
