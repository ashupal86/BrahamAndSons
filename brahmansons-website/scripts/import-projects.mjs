import { readdir, readFile, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import core from "./import-projects-core.cjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const intakeRoot = path.join(root, "content-intake");
const seedPath = path.join(root, "src/content/seed.json");
const dryRun = process.argv.includes("--dry-run");
const kebab = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const blocks = (summary) => [{ _type: "block", _key: "summary", style: "normal", markDefs: [], children: [{ _type: "span", _key: "summary-span", text: summary, marks: [] }] }];

let entries;
let hadErrors = false;
try { entries = await readdir(intakeRoot, { withFileTypes: true }); }
catch (error) { if (error.code === "ENOENT") { console.error("No content-intake/ folder found."); hadErrors = true; } else throw error; }
let seed = JSON.parse(await readFile(seedPath, "utf8"));
const initialSeed = JSON.stringify(seed);
let changed = false;
for (const entry of entries ?? []) {
  if (!entry.isDirectory() || entry.name === "_example") continue;
  const folder = path.join(intakeRoot, entry.name);
  let data;
  try { data = JSON.parse(await readFile(path.join(folder, "project.json"), "utf8")); }
  catch (error) { console.error(`${entry.name}: cannot read project.json (${error.message})`); hadErrors = true; continue; }
  const names = new Set(await readdir(folder));
  const errors = core.validateProject(data, entry.name, names);
  if (errors.length) { console.error(`${entry.name}:\n${errors.map((message) => `  - ${message}`).join("\n")}`); hadErrors = true; continue; }

  const photos = [];
  let cover;
  let failed = false;
  for (const photo of data.photos) {
    const outputName = `${kebab(path.parse(photo.file).name)}.webp`;
    const outputPath = path.join(root, "public/media/work", entry.name, outputName);
    if (dryRun) {
      const image = { url: `/media/work/${entry.name}/${outputName}`, alt: photo.alt, width: 2000, height: 1200, lqip: "" };
      photos.push(image);
      if (photo.file === data.cover) cover = image;
      console.log(`Would write public/media/work/${entry.name}/${outputName}`);
      continue;
    }
    try {
      await mkdir(path.dirname(outputPath), { recursive: true });
      const sourcePath = path.join(folder, photo.file);
      const convert = (width, quality) => sharp(sourcePath).rotate().resize({ width, height: width, fit: "inside", withoutEnlargement: true }).webp({ quality }).toBuffer({ resolveWithObject: true });
      let output = await convert(2000, 78);
      if (output.data.length > 500 * 1024) output = await convert(1600, 65);
      if (output.data.length > 500 * 1024) throw new Error("optimized image is still over 500 KB");
      await writeFile(outputPath, output.data);
      const lqipBytes = await sharp(path.join(folder, photo.file)).rotate().resize({ width: 20 }).webp({ quality: 30 }).toBuffer();
      const image = { url: `/media/work/${entry.name}/${outputName}`, width: output.info.width, height: output.info.height, lqip: `data:image/webp;base64,${lqipBytes.toString("base64")}`, alt: photo.alt };
      photos.push(image);
      if (photo.file === data.cover) cover = image;
      if (dryRun) console.log(`Would write public/media/work/${entry.name}/${outputName}`);
    } catch (error) { console.error(`${entry.name}/${photo.file}: image processing failed (${error.message})`); failed = true; hadErrors = true; break; }
  }
  if (failed) continue;
  const project = {
    _id: `project-${entry.name}`, title: data.title.trim(), slug: entry.name,
    typology: data.typology === "cafe" ? "hospitality" : data.typology,
    city: data.city.trim(), summary: data.summary.trim(), brief: data.brief?.trim(),
    areaSqft: typeof data.area === "string" ? Number(data.area.replace(/[^0-9]/g, "")) || undefined : undefined,
    ...(data.year === undefined ? {} : { year: data.year }), featured: data.featured ?? false, cover,
    gallery: photos.filter((photo) => photo !== cover), body: blocks(data.summary.trim()),
  };
  seed = core.upsertProject(seed, project);
  changed = true;
  console.log(`${dryRun ? "Would import" : "Imported"} ${project.title} (${project.slug}) with ${photos.length} photo(s)`);
}
if (hadErrors) process.exitCode = 1;
else if (!dryRun && changed && JSON.stringify(seed) !== initialSeed) await writeFile(seedPath, `${JSON.stringify(seed, null, 2)}\n`);
