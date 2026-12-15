# Built from this spec

This file lists every tool, app or site built from the Tressloom specification. **It must be updated every time something is built from the spec.** Keep it in the same pull request as the build, and do not mark a build "Live" until its unit, e2e and smoke tests are green.

## Tools built so far

<!-- BUILT-TABLE-START -->
| Name | Spec version | Repo | Live URL | Status | Date | CI |
| --- | --- | --- | --- | --- | --- | --- |
| _None yet_ | | | | | | |
<!-- BUILT-TABLE-END -->

## How to add an entry

1. Add one row between the two table markers above. Replace the "None yet" row when you add the first one.
2. Fill every column: name, the spec version it implements (see [docs/SPEC.md](docs/SPEC.md)), the repo link, the live URL, status (Planned, Building, Live or Retired), the date as YYYY-MM-DD, and a link to the passing CI run.
3. If you built only some modules, say which in the Name column, for example "ModuleOne only".
4. If the build deviates from the spec, link the pull request that explains why, and amend the spec if the deviation should stay.
5. Open the pull request. CI runs `npm run check`, which fails if the markers are missing or a row is malformed.

The full routine, including what a build must prove before it is listed, is in [docs/build-process.md](docs/build-process.md). The [hub](https://github.com/maximusmaximus/loomhouse) reads this table to show build status next to this spec.
