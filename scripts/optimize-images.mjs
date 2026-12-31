// Makes resized WebP copies of src/assets/images in public/images.
// Runs before `dev` and `build`; photos that are already up to date are skipped.
import { mkdir, readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SOURCE = "src/assets/images";
const OUTPUT = "public/images";
const widths = JSON.parse(await readFile("src/lib/image-widths.json", "utf8"));

const modified = (file) =>
  stat(file).then(
    (info) => info.mtimeMs,
    () => 0,
  );

let written = 0;
for (const file of await readdir(SOURCE, { recursive: true })) {
  if (!file.endsWith(".jpg")) continue;
  const source = path.join(SOURCE, file);
  const base = path.join(OUTPUT, file.slice(0, -".jpg".length));
  await mkdir(path.dirname(base), { recursive: true });

  for (const width of widths) {
    const target = `${base}-${width}.webp`;
    if ((await modified(target)) >= (await modified(source))) continue;
    await sharp(source)
      .resize({ width, withoutEnlargement: true })
      .keepExif()
      .webp({ quality: 78 })
      .toFile(target);
    written++;
  }
}
console.log(`Images ready (${written} written).`);
