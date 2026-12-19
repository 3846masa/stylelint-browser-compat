# Renovate update of `@mdn/browser-compat-data`

This runbook is for coding agents handling a Renovate PR that bumps
`@mdn/browser-compat-data` (BCD) in `packages/core/package.json`.

The goal is a PR that a human can review and merge:

- every BCD CSS entry is covered by a real spec,
- newly detectable features are implemented,
- undetectable features are documented in `LIMITATIONS.md`,
- all checks pass.

## Ground rules

- Do not edit the BCD package or change its version yourself. Work from the
  Renovate branch and keep its version bump.
- Never leave a `test.skip.spec.ts` behind. It is a placeholder, not a result.
- Do not rewrite unrelated spec expectations. The diff should only contain
  changes caused by the BCD update.
- When unsure whether a feature is detectable, prefer an accept-only spec plus
  a LIMITATIONS entry over a wrong rejecting test.
- A human reviews and merges the PR. Do not merge it yourself.

## Procedure

### 1. Install and inspect

```bash
pnpm install
git status --short
```

The BCD version is exact-pinned. Renovate only changes
`packages/core/package.json` (and the lockfile).

### 2. Regenerate the spec mirror

```bash
node packages/core/scripts/create_spec_file.ts
```

This walks the BCD CSS tree and:

- creates an empty `test.skip.spec.ts` for each new entry,
- removes empty skip placeholders whose BCD entry disappeared,
- warns about real `test.spec.ts` files whose BCD entry disappeared.

Inspect the result:

```bash
git status --short
find packages/core/tests -name 'test.skip.spec.ts'
node packages/core/scripts/create_spec_file.ts --check
```

The `--check` command is expected to fail while skip placeholders exist. That
is the point: they must be replaced.

### 3. Handle each new BCD entry

For every new `test.skip.spec.ts`:

1. Read the BCD entry and its MDN URL.
2. Decide whether the feature is detectable from CSS syntax alone.
3. Write a real `test.spec.ts`, then delete the skip file.

Use this decision tree:

- **Detectable** (property, at-rule, selector, function, unit, keyword,
  descriptor, or a combination of declarations): implement or extend the
  collector and add a rejecting case. If every target supports it, an accept
  case is fine, but say so in the PR.
- **Not detectable** (depends on DOM state, runtime layout, browser internals,
  user interaction, or cannot be isolated): add an accept case that exercises
  the syntax, delete the skip, and let the entry appear in the accept-only
  list of `LIMITATIONS.md`. Explain why in the PR.

Never leave an empty spec. `packages/core/src/spec_consistency.test.ts` checks
that skip files are empty placeholders with no real spec, and
`--check` rejects them.

### 4. Handle removed BCD entries

`create_spec_file` warns about stale real specs. For each one:

- delete the spec,
- remove collector code that only existed for it (search for the feature id),
- keep shared collectors used by other entries.

If a feature id is still emitted somewhere, the literal-id test in
`packages/core/src/bcd_maps.test.ts` fails.

### 5. Update hand-written maps

New BCD keys can require map updates:

- `packages/core/src/types/function_name_map.ts`
- `packages/core/src/types/unit_name_map.ts`
- `packages/core/src/types/value_name_map.ts`
- `packages/core/src/at-rules/media/media_feature_name_map.ts`
- `packages/core/src/at-rules/media/media_feature_value_list.ts`
- `packages/core/src/types/attr/type_unit_name_map.ts`

`packages/core/src/bcd_maps.test.ts` fails for stale map entries and for
uncovered `at-rules.media` entries. If a media entry is intentionally not
detected yet, add it to the explicit allowlist in that test with the reason.

### 6. Sync LIMITATIONS

```bash
node packages/core/scripts/sync_limitations.ts
```

Review the diff. It should only add/remove accept-only entries and the count.
Do not blindly accept removals: confirm that the corresponding spec is gone
or now has a rejecting case.

Check it:

```bash
node packages/core/scripts/sync_limitations.ts --check
```

### 7. Run the checks

Start focused, then run everything:

```bash
mise run //packages/core:test
mise run test
mise run lint
```

`mise run lint` includes the spec mirror, LIMITATIONS and package-content checks.

### 8. Self-review the diff

- [ ] No `test.skip.spec.ts` remains.
- [ ] Every new BCD entry has a real spec.
- [ ] Every removed BCD entry has no spec and no dead collector.
- [ ] LIMITATIONS changes match the accept-only set.
- [ ] Hand-written maps are updated or deliberately allowlisted.
- [ ] No unrelated spec churn.
- [ ] `mise run test` and `mise run lint` pass.

### 9. Update the PR

Use the Renovate branch when possible. Commit with a conventional message:

```text
feat: follow @mdn/browser-compat-data vX.Y.Z
```

Use `fix:` instead when the update only corrects existing data.

The PR description should include:

- the new BCD version,
- the number of added and removed CSS entries,
- newly detected features,
- new accept-only entries and why each is not detectable,
- implementation changes (collectors, maps),
- the commands that were run and their results.

## Useful references

- `packages/core/LIMITATIONS.md` - what cannot be detected from syntax
- `packages/core/src/bcd_maps.test.ts` - map and media coverage checks
- `packages/core/src/spec_consistency.test.ts` - spec / LIMITATIONS invariants
- `packages/core/scripts/create_spec_file.ts` - BCD mirror
- `packages/core/scripts/sync_limitations.ts` - accept-only list
