const fs = require("fs");
const path = require("path");
const ALLOWED = new Set([".html",".xml",".txt",".jpg",".jpeg",".png",".svg",".webp",".ico",".webmanifest",".js",".css"]);
const SKIP = new Set(["tailwind.config.js","copy-dist.js","tw-input.css"]);
const css = fs.readFileSync("tailwind.css", "utf8");
if (css.length < 8000 || !css.includes(".hidden")) {
  console.error("tailwind.css looks wrong, stopping the build so the old site stays live.");
  process.exit(1);
}
fs.rmSync("dist", { recursive: true, force: true });
fs.mkdirSync("dist");
let count = 0;
for (const f of fs.readdirSync(".")) {
  if (!fs.statSync(f).isFile() || SKIP.has(f)) continue;
  if (!ALLOWED.has(path.extname(f).toLowerCase())) continue;
  fs.copyFileSync(f, path.join("dist", f));
  count++;
}
if (!fs.existsSync("dist/index.html") || !fs.existsSync("dist/tailwind.css")) {
  console.error("index.html or tailwind.css missing in dist, stopping.");
  process.exit(1);
}
console.log("Copied " + count + " files to dist");
