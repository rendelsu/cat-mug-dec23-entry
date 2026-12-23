// The Cat Clearly Did Not Knock Over That Mug
// Copies the committed 1024x1024 entry image to /output/entry.png.
// Runtime uses only Node's standard library; the picture itself is
// rendered ahead of time and shipped in this repository as entry.png.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

process.umask(0o022);

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outputDir = "/output";
const destination = join(outputDir, "entry.png");

mkdirSync(outputDir, { recursive: true, mode: 0o755 });
copyFileSync(source, destination);
console.log("Wrote " + destination);
