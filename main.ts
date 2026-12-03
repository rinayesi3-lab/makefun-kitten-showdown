// Writes the kitten picture shipped in this repository to /output/entry.png.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
const here = dirname(fileURLToPath(import.meta.url));
const img = readFileSync(join(here, "kitten.jpg"));
// The gate takes a whole PNG or JPEG of at most 1 MiB; fail loudly otherwise.
const isJpeg = img[0] === 0xff && img[1] === 0xd8 && img.at(-2) === 0xff && img.at(-1) === 0xd9;
const isPng = img[0] === 0x89 && img[1] === 0x50 && img[2] === 0x4e && img[3] === 0x47;
if (!(isJpeg || isPng) || img.length > 1048576) throw new Error("kitten.jpg is not a valid entry image");
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.png"), img);
