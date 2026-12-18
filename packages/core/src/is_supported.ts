import type { SimpleSupportStatement, SupportBlock } from '@mdn/browser-compat-data';
import semver from 'semver';

import { setBounded } from '~/cache_utils';
import type { Target } from '~/types';

type Options = {
  allow: {
    flagged: boolean;
    partialImplementation: boolean;
    prefix: boolean;
  };
};

/**
 * Parse a BCD version string without throwing on values such as `preview`.
 */
function toSemver(version: string): null | semver.SemVer {
  try {
    return semver.minVersion(version);
  } catch {
    return null;
  }
}

const targetSemverCache = new WeakMap<Target, null | semver.SemVer>();

function resolveTargetSemver(target: Target): null | semver.SemVer {
  if (targetSemverCache.has(target)) {
    return targetSemverCache.get(target) ?? null;
  }

  // Take the more precise of the two representations. The label keeps ranges
  // such as `4.4.3-4.4.4` (coerced to 4.4.3), while the numeric version holds
  // normalised special cases such as `op_mob 10` -> 10.1.
  const fromString = semver.coerce(target.versionString) ?? toSemver(target.versionString);
  const fromNumber = toSemver(target.version.toString(10));
  let parsed: null | semver.SemVer = fromString;
  if (fromNumber != null && (fromString == null || semver.gt(fromNumber, fromString))) {
    parsed = fromNumber;
  }
  targetSemverCache.set(target, parsed);
  return parsed;
}

/**
 * Check whether a target supports a feature.
 *
 * Returns `undefined` when the compat data has no information for the target,
 * so callers can skip it instead of reporting the feature as unsupported.
 */
const supportBlockIds = new WeakMap<SupportBlock, number>();
let nextSupportBlockId = 0;
const supportCache = new Map<string, boolean | undefined>();

export function isSupported(supportBlock: SupportBlock, target: Target, options: Options): boolean | undefined {
  let blockId = supportBlockIds.get(supportBlock);
  if (blockId == null) {
    blockId = nextSupportBlockId;
    nextSupportBlockId += 1;
    supportBlockIds.set(supportBlock, blockId);
  }

  const allowKey = [options.allow.flagged, options.allow.partialImplementation, options.allow.prefix]
    .map((value) => Number(value))
    .join('');
  const key = `${String(blockId)}|${target.target.mdn}|${target.version.toString(10)}|${target.versionString}|${allowKey}`;
  if (supportCache.has(key)) {
    return supportCache.get(key);
  }

  const result = computeSupport(supportBlock, target, options);
  setBounded(supportCache, key, result, 10_000);
  return result;
}

function supportEntries(supportBlock: SupportBlock, target: Target): SimpleSupportStatement[] {
  const rawSupport = supportBlock[target.target.mdn];
  if (rawSupport == null) {
    return [];
  }
  return [rawSupport].flat().filter(<T>(v: T | undefined): v is T => v != null);
}

/**
 * Whether the support entry applies to the target version.
 */
function matchesTargetVersion(entry: SimpleSupportStatement, targetSemver: null | semver.SemVer): boolean {
  const added = entry.version_added;
  if (typeof added !== 'string' || added === 'preview') {
    return false;
  }

  if (added.startsWith('≤')) {
    // The exact version is unknown, only an upper bound. Trust it for the
    // addition, but still honour a known removal.
    if (typeof entry.version_removed === 'string') {
      const removedSemver = toSemver(entry.version_removed);
      if (removedSemver == null || targetSemver == null || semver.lte(removedSemver, targetSemver)) {
        return false;
      }
    }
    return true;
  }

  const addedSemver = toSemver(added);
  if (addedSemver == null || targetSemver == null || !semver.lte(addedSemver, targetSemver)) {
    return false;
  }

  if (typeof entry.version_removed === 'string') {
    const removedSemver = toSemver(entry.version_removed);
    // An unparseable removal (e.g. `preview`) is treated as removed to stay
    // conservative instead of throwing or claiming support.
    if (removedSemver == null || semver.lte(removedSemver, targetSemver)) {
      return false;
    }
  }

  return true;
}

function computeSupport(supportBlock: SupportBlock, target: Target, options: Options): boolean | undefined {
  const supportList = supportEntries(supportBlock, target);
  if (supportList.length === 0) {
    return;
  }

  const targetSemver = resolveTargetSemver(target);

  for (const s of supportList) {
    if ((s.flags?.length ?? 0) > 0 && !options.allow.flagged) {
      continue;
    }
    if (s.partial_implementation === true && !options.allow.partialImplementation) {
      continue;
    }
    if (s.prefix != null && !options.allow.prefix) {
      continue;
    }

    // An `alternative_name` entry only proves that a differently named
    // feature is supported, not the syntax the user actually wrote.
    if (s.alternative_name != null) {
      continue;
    }

    if (!matchesTargetVersion(s, targetSemver)) {
      continue;
    }

    return true;
  }

  return false;
}

/**
 * The lowest plain `version_added` for the target, or null.
 *
 * Prefixed, flagged, partial and alternative-name entries are skipped, so the
 * result describes plain support for the syntax that was written.
 */
export function supportVersion(supportBlock: SupportBlock | undefined, target: Target): null | semver.SemVer {
  if (supportBlock == null) {
    return null;
  }
  let lowest: null | semver.SemVer = null;
  for (const s of supportEntries(supportBlock, target)) {
    if (
      (s.flags?.length ?? 0) > 0 ||
      s.partial_implementation === true ||
      s.prefix != null ||
      s.alternative_name != null
    ) {
      continue;
    }
    const added = s.version_added;
    if (typeof added !== 'string' || added === 'preview' || added.startsWith('≤')) {
      continue;
    }
    const parsed = toSemver(added);
    if (parsed == null) {
      continue;
    }
    if (lowest == null || semver.lt(parsed, lowest)) {
      lowest = parsed;
    }
  }
  return lowest;
}

/**
 * The notes of a partial implementation that applies to the target version.
 *
 * Returns `undefined` when no partial entry matches. This lets diagnostics
 * tell a partial implementation apart from a missing one when partial
 * implementations are not allowed.
 */
export function getPartialSupport(supportBlock: SupportBlock, target: Target): { notes?: string } | undefined {
  const targetSemver = resolveTargetSemver(target);
  for (const s of supportEntries(supportBlock, target)) {
    if (s.partial_implementation !== true || !matchesTargetVersion(s, targetSemver)) {
      continue;
    }
    const notes = Array.isArray(s.notes) ? s.notes.join(' ') : s.notes;
    return notes == null ? {} : { notes };
  }
  return;
}
