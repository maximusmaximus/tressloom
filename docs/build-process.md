# Build process: every time something is built from this spec

This is the routine for people and agents. Follow it every time.

## Checklist

1. **Pick the spec version** you implement (see [SPEC.md](SPEC.md)). Note it in your repo's README.
2. **Name the repo as one word** (no hyphens), and make it clean and clear: README, docs, license, CI badge.
3. **Create the repo with the pipeline from [testing.md](testing.md)** before writing features, so the first commit is already gated.
4. **Build the modules** you chose, plus the app's own GitHub Pages view ([pages-view.md](pages-view.md)), with the "i" rule, share links with OG images, sensors with fallbacks, pairing where desktop is preferred, Google sign-in for saved data, the animated loader, budgets and telemetry.
5. **Publish the privacy page** that matches reality ([privacy.md](privacy.md)).
6. **Get green:** unit, e2e and smoke tests pass in CI on the default branch.
7. **Update [BUILT.md](../BUILT.md) in this repository** with a row for the new tool: name, spec version, repo link, live URL, status, date and a link to the green CI run.
8. **Link back:** the built repo's README has an "Inspired by" section and a "Built from the Tressloom spec" section linking to this repo.
9. **Report** the entry to the owner. The [hub](https://github.com/maximusmaximus/loomhouse) picks up the new row from BUILT.md.

If any step is not done, the status stays Planned or Building. Do not mark Live.

## Updating the spec

- If the build teaches something, open a pull request here that changes the spec, bumps the spec version and notes it in the changelog below.
- Keep docs short and plain. Prefer tables over long prose.

## Privacy of the spec itself

This repository must contain no personal information: no real names of people, no email addresses, no home or office addresses, no names of personal devices, computers, servers or networks, no wallet addresses and no secrets. Only public repository links in "Inspired by" may name outside accounts. `npm run check` scans for obvious patterns (emails, key-like strings, wallet-like strings, private network addresses) and fails if it finds them. Review by a person is still needed.

## Changelog

| Version | Date | Change |
| --- | --- | --- |
| 0.1.0 | 2026-12-15 | First complete draft of the specification, generated with the Loomhouse pattern |
