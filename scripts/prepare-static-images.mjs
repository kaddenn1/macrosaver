import { createHash } from "node:crypto";
import { availableParallelism } from "node:os";
import { copyFile, mkdir, readFile, readdir, rm, stat, writeFile, rename } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { generatedDirectory, generatedWidthsFor, isStaticImagePath, rootImages, sourceDirectories, staticImageRelativePath } from "../lib/static-image-paths.mjs";

// Vercel production/preview builds use a disposable checkout. Compact large
// original public assets there as well, while leaving all Git originals and
// their public URLs in place. Local builds don't change tracked photos.
const root = path.resolve(process.env.MACROSAVER_IMAGE_PUBLIC_DIR ?? "public");
const compactOriginals = process.env.VERCEL === "1" || process.argv.includes("--compact-originals");
const output = path.join(root, generatedDirectory);
const cache = path.resolve(".next/cache/macrosaver-static-images-v1");
const workers = Math.min(4, availableParallelism());
sharp.concurrency(1);

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = await Promise.all(entries.map(entry => {
    const name = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(name) : entry.isFile() ? [name] : [];
  }));
  return files.flat();
}
async function exists(file) {
  try { return (await stat(file)).size > 0; } catch (err) {
    if (err.code === "ENOENT") return false;
    throw err;
  }
}
async function compactOriginal(source, input, metadata, relative) {
  // Nutrition panels should remain available at their original resolution.
  if (!compactOriginals || relative.startsWith("products/labels/") || input.length < 150_000) return input.length;
  const format = metadata.format;
  // Some historical .jpg URLs actually contain PNG data with transparency.
  // Keep the actual original encoding and alpha rather than flattening these
  // images; the responsive WebP variants have correct file extensions.
  if (!["png", "jpeg", "webp", "avif"].includes(format)) return input.length;
  const resized = sharp(input).autoOrient().resize({ width: 1440, height: 1440, fit: "inside", withoutEnlargement: true });
  const encoder = format === "png" ? resized.png({ compressionLevel: 8, palette: true, quality: 95, effort: 3 })
    : format === "jpeg" ? resized.jpeg({ quality: 90, mozjpeg: true })
    : format === "webp" ? resized.webp({ quality: 90, effort: 3 })
    : resized.avif({ quality: 80, effort: 3 });
  const result = await encoder.toBuffer();
  if (result.length >= input.length) return input.length;
  const temporary = source + ".macrosaver-tmp";
  await writeFile(temporary, result);
  await rename(temporary, source);
  return result.length;
}

const files = (await Promise.all(sourceDirectories.map(dir => walk(path.join(root, dir))))).flat();
files.push(...rootImages.map(file => path.join(root, file)));
const sources = files.map(file => ({ file, relative: path.relative(root, file).split(path.sep).join("/") }))
  .filter(({ relative }) => isStaticImagePath("/" + relative))
  .sort((a, b) => a.relative.localeCompare(b.relative));

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await mkdir(cache, { recursive: true });
let originalBytes = 0;
let retainedBytes = 0;
let variantBytes = 0;
let cachedVariants = 0;
let generatedVariants = 0;
let next = 0;
async function processSource() {
  for (;;) {
    const index = next++;
    if (index >= sources.length) return;
    const { file, relative } = sources[index];
    const input = await readFile(file);
    const metadata = await sharp(input).metadata();
    if (!metadata.width || !metadata.height || (metadata.pages ?? 1) > 1) {
      throw new Error(`Unsupported or animated image: ${relative}`);
    }
    const quality = relative.startsWith("products/labels/") ? 92 : 84;
    const hash = createHash("sha256").update(`v1|${quality}|${sharp.versions.sharp}|`).update(input).digest("hex");
    const cached = path.join(cache, hash);
    await mkdir(cached, { recursive: true });
    originalBytes += input.length;
    // Decode and resize each actual format, even when the filename extension
    // doesn't match its contents. Preserve alpha and the full (uncropped) image.
    for (const width of generatedWidthsFor("/" + relative)) {
      generatedVariants++;
      const destination = path.join(root, staticImageRelativePath("/" + relative, width));
      const cachedFile = path.join(cached, `${width}.webp`);
      await mkdir(path.dirname(destination), { recursive: true });
      if (!(await exists(cachedFile))) {
        const bytes = await sharp(input).autoOrient().resize({ width, withoutEnlargement: true })
          .webp({ quality, alphaQuality: 100, effort: 2 }).toBuffer();
        // Deduplicated source photos may be processed concurrently; atomic
        // rename prevents another worker from seeing a partially written cache.
        const temp = `${cachedFile}.${index}.tmp`;
        await writeFile(temp, bytes);
        await rename(temp, cachedFile);
      } else { cachedVariants++; }
      await copyFile(cachedFile, destination);
      const variantSize = (await stat(destination)).size;
      variantBytes += variantSize;
    }
    const retainedSize = await compactOriginal(file, input, metadata, relative);
    retainedBytes += retainedSize;
  }
}
await Promise.all(Array.from({ length: workers }, processSource));
const mb = bytes => (bytes / 1024 / 1024).toFixed(1) + " MiB";
console.log(`Prepared ${sources.length} source images, ${generatedVariants} static WebP variants (${cachedVariants} cache hits).`);
console.log(`Original source bytes: ${mb(originalBytes)}; retained originals: ${mb(retainedBytes)}; static variants: ${mb(variantBytes)}; total served asset pool: ${mb(retainedBytes + variantBytes)}.`);
