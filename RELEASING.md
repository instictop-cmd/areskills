# Releasing

ARES publishes to npm from a tagged GitHub Actions run. The tag must match the
version in `package.json`.

## Before the first release

1. Create an npm access token with publish rights for `areskills`.
2. Add it to the GitHub repository as the `NPM_TOKEN` secret.
3. Confirm `npm view areskills` is still a 404 (the name is free).

## Release a version

```sh
# from a clean main
npm version patch        # or minor / major; creates a commit and a vX.Y.Z tag
git push origin main --follow-tags
```

The `Release` workflow then:

1. checks that `vX.Y.Z` equals `package.json`'s version;
2. runs the full test suite (including a packed-tarball install);
3. publishes with `--provenance`, so npm links the artifact to this workflow run.

## After publishing

- Verify with `npm view areskills version` and `npx areskills --version`.
- Create the GitHub release from the tag with notes from `CHANGELOG.md`.
- If the repository is made public, update the README badges and links.

## Manual fallback

If Actions is unavailable, run `npm publish --access public` locally after
`npm test`, then push the tag. Prefer the workflow: provenance is only attached
when publishing from CI.
