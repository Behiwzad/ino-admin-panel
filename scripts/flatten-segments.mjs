// The static export writes segment-prefetch payloads as nested folders
// (dashboard/__next.!KGFkbWluKQ/dashboard/__PAGE__.txt) but the client router
// requests them as one flat dotted file name (dashboard/__next.!KGFkbWluKQ.dashboard.__PAGE__.txt).
// On a plain static host such as GitHub Pages those requests 404, so write flat copies next to them.
import { copyFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const root = process.argv[2] ?? "out";
let n = 0;

const files = (dir) => readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? files(join(dir, f)) : [join(dir, f)]));

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (!statSync(p).isDirectory()) continue;
    if (name.startsWith("__next.")) {
      for (const f of files(p)) {
        copyFileSync(f, join(dir, `${name}.${relative(p, f).split(sep).join(".")}`));
        n++;
      }
    } else walk(p);
  }
}

walk(root);
console.log(`flatten-segments: wrote ${n} flat prefetch files in ${root}/`);
