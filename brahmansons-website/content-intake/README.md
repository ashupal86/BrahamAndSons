# Project photo intake

Create one folder per project under `content-intake/<project-slug>/`. Copy the original photos into that folder and add `project.json` using `_example/project.json` as the template. The `cover` filename must also appear in `photos`; every photo needs a descriptive `alt` value.

Run `npm run import:projects` from `brahmansons-website/` to validate, optimize and add or update projects in the local seed content. Preview changes with `npm run import:projects -- --dry-run`. The command writes optimized WebP files to `public/media/work/<project-slug>/` and updates `src/content/seed.json`. Keep the originals and any client supplied data in this ignored intake folder.

Supported source formats: JPEG, PNG and WebP. Choose a unique, stable folder slug using lowercase letters, numbers and hyphens.
