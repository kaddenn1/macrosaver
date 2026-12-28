import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { products } from "../data/products.ts";
import { RECIPES } from "../lib/recipes.ts";
import { productLabelPhotos } from "../data/labelPhotos.ts";
import { staticImageUrl, isStaticImagePath, staticWidths, generatedWidthsFor } from "../lib/static-image-paths.mjs";

test("catalog and nutrition photo URLs map to prebuilt local assets", () => {
  const photos = [...products.map(p => p.image).filter(Boolean), ...Object.values(productLabelPhotos).flat().map(p => p.src), ...RECIPES.map(recipe => recipe.image).filter(Boolean)];
  assert.ok(photos.length > 500);
  for (const src of photos) {
    assert.ok(isStaticImagePath(src), src);
    assert.ok(existsSync("public" + src), src);
    for (const width of staticWidths) {
      const encoded = src.split("/").map(encodeURIComponent).join("/");
      const expected = generatedWidthsFor(src).includes(width) ? "/static-images-v1/" + width + encoded + ".webp" : encoded;
      assert.equal(staticImageUrl(src, width), expected);
    }
  }
});

test("static loader caps responsive widths, escapes file names and leaves unsupported assets alone", () => {
  assert.equal(staticImageUrl("/products/example photo.jpg", 100), "/static-images-v1/256/products/example%20photo.jpg.webp");
  assert.equal(staticImageUrl("/products/6.jpg", 2048), "/static-images-v1/1440/products/6.jpg.webp");
  assert.equal(staticImageUrl("/logo.png", 20), "/static-images-v1/96/logo.png.webp");
  assert.equal(staticImageUrl("/file.svg", 96), "/file.svg");
  assert.equal(staticImageUrl("https://example.com/image.png", 96), "https://example.com/image.png");
  assert.equal(isStaticImagePath("/products/../logo.png"), false);
});
