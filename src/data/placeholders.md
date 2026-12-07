# Content placeholders

Every item below is fake or missing content that the team should replace.
Search the code for `TODO(content)` to jump to each one.

| Where | What to provide | File |
|---|---|---|
| Home hero | Final tagline and subtitle | `src/data/site.ts` (`hero`) |
| Home "world-class team" | Number of students, number of majors | `src/data/site.ts` (`worldClass`) |
| Cars: missing figures (hidden) | Supply missing weight, motor power, accumulator capacity or top speed; unknown figures are omitted from the page | `src/data/garage.json` specs, parsed by `src/data/cars.ts` |
| Cars: achievements | Per-competition results for each car | `src/pages/cars.astro` |
| Team | Member lists are from `src/content/seasons`; seasons 2025-2026+ not added yet | `src/content/seasons/` |
| Blog | Real posts (cover, date, title, excerpt, body) | `src/pages/blog.astro` |
| Videos | Real video embeds | `src/pages/videos.astro` |
