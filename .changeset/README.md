# Changesets

Each change to puchero gets a small file here that says what changed and
whether it's a patch, minor or major change. Make one with `npx changeset`.

At release time, `npm run release` turns these files into the new version
number and the `CHANGELOG.md` entry, and pins the registry's links to the new
tag. See "Releasing a version" in MAINTAINING.md.
