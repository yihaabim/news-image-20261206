import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// News-image entry: copy the rendered front page to /output/entry.png.
// The image itself is produced by render_v4.py (deterministic Pillow render).
const src = new URL("./entry.png", import.meta.url);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.png", readFileSync(src));
