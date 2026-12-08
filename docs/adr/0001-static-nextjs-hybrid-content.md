# Static Next.js Architecture with Hybrid In-Repo Content

We are building a dual-purpose personal portfolio (fast recruiter scanning plus deep interactive project exploration) using standard Next.js (React + TypeScript) deployed to Vercel, where all pages are statically pre-rendered at build time from in-repo content: typed data files for structured resume entities (**Profile**, **Companies**, **Roles**, **Education Entries**, **Experiments**, and **Stage Artifacts**) and MDX files for long-form **Case Studies**. The site is intentionally web-only with no printable or PDF resume output and no external CMS or runtime API dependencies.

## Considered Options

- **Astro + React islands**: Ships less baseline JavaScript, but splits interactive state (command palette, cross-section **Skill** spotlighting, **Hero Stage** motion, and route transitions) across island boundaries.
- **Headless CMS (Sanity / Notion)**: Adds web-UI editing, but introduces external service dependencies, sync overhead, and weaker compile-time schema guarantees for a developer-maintained repo.
- **Pure static export (`output: 'export'`)**: Maximizes host portability, but gives up Next.js built-in image optimization and makes adding future server routes (e.g., contact form or live widgets) harder.
- **Single-source web + PDF resume**: Rejected because "resume in website form" is a content metaphor here, not a requirement for a printable document; dropping print parity avoids constraining interactive web layouts to paper formats.

## Consequences

- Content updates happen via Git commits and trigger static rebuilds on Vercel, with TypeScript validating structured fields at build time.
- Zero external API keys or runtime services are required for v1, keeping load times predictable and maintenance minimal.
- Future contributors should not add print stylesheets or PDF export pipelines unless requirements explicitly change.
