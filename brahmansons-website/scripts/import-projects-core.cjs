const TYPOLOGIES = new Set(["home", "office", "hospitality", "retail", "commercial-building", "cafe"]);

function validateProject(data, folderSlug, files) {
  const errors = [];
  if (!data || typeof data !== "object" || Array.isArray(data)) return ["project.json must contain a JSON object"];
  for (const field of ["title", "typology", "city", "summary"]) {
    if (typeof data[field] !== "string" || !data[field].trim()) errors.push(`${field} is required`);
  }
  if (!TYPOLOGIES.has(data.typology)) errors.push(`typology must be one of: ${[...TYPOLOGIES].join(", ")}`);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(folderSlug)) errors.push("folder name must be a lowercase slug using letters, numbers and hyphens");
  if (!Array.isArray(data.photos) || data.photos.length === 0) errors.push("photos must contain at least one photo");
  const photos = Array.isArray(data.photos) ? data.photos : [];
  const names = new Set();
  for (const [index, photo] of photos.entries()) {
    if (!photo || typeof photo.alt !== "string" || !photo.alt.trim()) errors.push(`photos[${index}].alt is required`);
    if (!photo || typeof photo.file !== "string" || /[/\\]/.test(photo.file) || !/\.(jpe?g|png|webp)$/i.test(photo.file)) {
      errors.push(`photos[${index}].file must be a photo filename (jpg, jpeg, png or webp)`);
      continue;
    }
    if (!files.has(photo.file)) errors.push(`photo file not found: ${photo.file}`);
    const output = photo.file.replace(/\.[^.]+$/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    if (names.has(output)) errors.push(`photo filenames produce a duplicate output name: ${output}`);
    names.add(output);
  }
  if (!photos.some((photo) => photo?.file === data.cover)) errors.push("cover must match one of the photos[].file values");
  if (data.year !== undefined && (!Number.isInteger(data.year) || data.year < 1900 || data.year > 2200)) errors.push("year must be a four-digit year");
  if (data.featured !== undefined && typeof data.featured !== "boolean") errors.push("featured must be true or false");
  return errors;
}

function upsertProject(seed, project) {
  const projects = [...(seed.projects || [])];
  const index = projects.findIndex((item) => item.slug === project.slug);
  if (index >= 0) project.order = projects[index].order;
  else project.order = projects.reduce((maximum, item) => Math.max(maximum, item.order || 0), 0) + 1;
  if (index >= 0) projects[index] = project;
  else projects.push(project);
  return { ...seed, projects };
}

module.exports = { validateProject, upsertProject };
