import type { SupportBlock } from '@mdn/browser-compat-data';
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

function computeSupport(supportBlock: SupportBlock, target: Target, options: Options): boolean | undefined {
  const rawSupport = supportBlock[target.target.mdn];
  if (rawSupport == null) {
    return;
  }

  const supportList = [rawSupport].flat().filter(<T>(v: T | undefined): v is T => v != null);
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

    const added = s.version_added;
    if (typeof added !== 'string' || added === 'preview') {
      continue;
    }

    if (added.startsWith('≤')) {
      // The exact version is unknown, only an upper bound. Trust it for the
      // addition, but still honour a known removal.
      if (typeof s.version_removed === 'string') {
        const removedSemver = toSemver(s.version_removed);
        if (removedSemver == null || targetSemver == null || semver.lte(removedSemver, targetSemver)) {
          continue;
        }
      }
      return true;
    }

    const addedSemver = toSemver(added);
    if (addedSemver == null || targetSemver == null) {
      continue;
    }
    if (!semver.lte(addedSemver, targetSemver)) {
      continue;
    }

    if (typeof s.version_removed === 'string') {
      const removedSemver = toSemver(s.version_removed);
      // An unparseable removal (e.g. `preview`) is treated as removed to stay
      // conservative instead of throwing or claiming support.
      if (removedSemver == null || semver.lte(removedSemver, targetSemver)) {
        continue;
      }
    }

    return true;
  }

  return false;
}
