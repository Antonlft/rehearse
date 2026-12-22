# Rehearse

README.md is the reference for layout, question format and saved data. Read the section you need.

- Question ids and generator keys are permanent: never rename, renumber or reuse one.
- Saved data changes are additive only. For a new top-level field, bump `SCHEMA_VERSION` and update the README history.
- New script and stylesheet tags in `index.html` end in `?v=dev`.
- No framework, build step or dependency.
- The repo is public: no PDFs, paid material or personal documents.
- Pushing to `main` publishes the site.

## Checking

- Run the check for what you changed, once. Run all four scripts in `scripts/` once before a push.
- Don't re-run passing checks or benchmark unless I ask.
- Do what I asked. List other ideas at the end.
- For a change to saved data, check as much as you need to.
