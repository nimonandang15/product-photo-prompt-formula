import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry = [
  "Template: Studio e-commerce photo of [product], [material/color/finish], [hero detail facing camera], centered filling 70% frame on [surface], [seamless background color], [lighting: direction, softbox/window, fill], [shadow: soft/hard], shot [angle], [lens mm], [aperture, depth], [style/mood], 5500K true color, square crop; no hands, text, watermark, props, distortion.",
  "Example: Studio e-commerce photo of handmade soap bar, amber translucent with oat flecks, stamped logo facing camera, centered filling 70% frame on wet slate, seamless warm-beige background, left softbox, weak right fill, soft shadow, shot 45°, 85mm macro, f/8 sharp throughout, minimal premium mood, 5500K true color, square crop; no hands, text, watermark, props, distortion.",
].join("\n");

const words = entry.trim().split(/\s+/).length;
if (words >= 120) throw new Error(`entry has ${words} words, must be under 120`);
if (entry.length > 780) throw new Error(`entry has ${entry.length} characters, gate is 780`);
for (const slot of ["[product]", "[surface]", "[lighting:", "[angle]", "[lens", "[style/mood]"]) {
  if (!entry.includes(slot)) throw new Error(`missing reusable slot ${slot}`);
}

const target = process.env.ENTRY_OUT ?? "/output/entry.txt";
try {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, entry + "\n", "utf8");
} catch {
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", entry + "\n", "utf8");
}
console.log(`wrote entry: ${words} words, ${entry.length} characters`);
