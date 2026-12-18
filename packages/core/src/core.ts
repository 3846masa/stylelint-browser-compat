import path from 'node:path';

import type * as csstree from '@eslint/css-tree';
import browserslist from 'browserslist';
import semver from 'semver';

import { getCompatIdentifier } from '~/bcd';
import { setBounded } from '~/cache_utils';
import { collectFeatures } from '~/collect_features';
import { createDocumentView } from '~/document';
import { CompatError } from '~/errors';
import { getPartialSupport, isSupported, supportVersion } from '~/is_supported';
import { messages } from '~/messages';
import { parseOptions } from '~/options';
import type { Options } from '~/options';
import { parseBrowsersListVersion } from '~/parse_browserslist_version';
import type { Diagnostic, Feature, Target } from '~/types';

export type LintContext = {
  filename?: string;
};

/**
 * The minimal shape core reads from an `@eslint/css-tree` stylesheet AST.
 * Adapters pass the AST they already have without depending on its full type.
 */
export type StyleSheetLike = {
  children: {
    forEach: (callback: (node: unknown) => void) => void;
  };
  loc?: { end: { offset: number }; start: { offset: number } } | null | undefined;
  type: 'StyleSheet';
};

export type Position = {
  column: number;
  line: number;
};

export type Locator = {
  toPosition: (offset: number) => Position;
};

export function createLocator(code: string): Locator {
  const lineStarts = [0];
  for (let index = 0; index < code.length; index += 1) {
    const char = code[index];
    if (char === '\n' || (char === '\r' && code[index + 1] !== '\n')) {
      lineStarts.push(index + 1);
    }
  }

  return {
    toPosition(offset: number): Position {
      const clamped = Math.max(0, Math.min(offset, code.length));
      let low = 0;
      let high = lineStarts.length - 1;
      while (low < high) {
        const middle = Math.ceil((low + high) / 2);
        if ((lineStarts[middle] as number) <= clamped) {
          low = middle;
        } else {
          high = middle - 1;
        }
      }
      const lineStart = lineStarts[low] as number;
      return { column: clamped - lineStart, line: low + 1 };
    },
  };
}

/**
 * Fall back to the closest ancestor entry when a sub-feature has no mdn_url.
 */
function findMdnUrl(featureId: string): string | undefined {
  const parts = featureId.split('.');
  for (let length = parts.length; length > 0; length -= 1) {
    const compat = getCompatIdentifier(parts.slice(0, length).join('.'));
    const url = compat?.__compat?.mdn_url;
    if (url != null) {
      return url;
    }
  }
  return;
}

/**
 * Whether a generic value feature is only attributed to the grid layout
 * context for this target.
 *
 * BCD records one support entry per value keyword, without per-layout-context
 * versions. When that entry is at least as new as the grid context, it may
 * describe grid support only, so it is not reported outside a grid context.
 */
function isGridAttributedValue(feature: Feature, target: Target): boolean {
  if (feature.layoutContext == null || feature.layoutContext === 'grid') {
    return false;
  }
  const parts = feature.id.split('.');
  if (parts.length !== 3 || parts[0] !== 'properties') {
    return false;
  }
  const prop = parts[1] as string;
  const gridCompat =
    getCompatIdentifier(`properties.${prop}.context_grid`) ?? getCompatIdentifier(`properties.${prop}.grid_context`);
  const flexCompat =
    getCompatIdentifier(`properties.${prop}.context_flex`) ?? getCompatIdentifier(`properties.${prop}.flex_context`);
  const valueVersion = supportVersion(getCompatIdentifier(feature.id)?.__compat?.support, target);
  const gridVersion = supportVersion(gridCompat?.__compat?.support, target);
  if (valueVersion == null || gridVersion == null) {
    return false;
  }
  // A value shared by both contexts is not grid-specific.
  const flexVersion = supportVersion(flexCompat?.__compat?.support, target);
  if (flexVersion != null && semver.eq(valueVersion, flexVersion)) {
    return false;
  }
  return semver.gte(valueVersion, gridVersion);
}

function diagnoseFeature(feature: Feature, targets: Target[], options: Options): Diagnostic[] {
  const start = feature.node.startOffset + feature.index;
  const end = feature.node.startOffset + feature.endIndex;
  const compat = getCompatIdentifier(feature.id);

  if (compat?.__compat == null) {
    return [
      {
        end,
        featureId: feature.id,
        message: messages.featureIsNotInCompatData(feature.id),
        start,
      },
    ];
  }

  const { mdn_url: mdnUrl, support } = compat.__compat;

  if (!options.allow.prefix && feature.prefix != null) {
    return [
      {
        end,
        featureId: feature.id,
        message: messages.disallowPrefix(feature.name),
        start,
      },
    ];
  }

  const unsupportedTargets = targets.filter((target) => {
    if (isGridAttributedValue(feature, target)) {
      return false;
    }
    return isSupported(support, target, { allow: options.allow }) === false;
  });

  if (unsupportedTargets.length === 0) {
    return [];
  }

  const formatTargets = (list: Target[]): string =>
    Array.from(new Map(list.map((target) => [target.target.name, target])).values())
      .map((target) => `${target.target.name} ${target.versionString}`)
      .join(', ');

  const partialTargets: Array<{ notes: string | undefined; target: Target }> = [];
  const rejectedTargets: Target[] = [];
  for (const target of unsupportedTargets) {
    const partial = getPartialSupport(support, target);
    const wouldBeSupported =
      partial != null &&
      isSupported(support, target, { allow: { ...options.allow, partialImplementation: true } }) === true;
    if (wouldBeSupported) {
      partialTargets.push({ notes: partial.notes, target });
    } else {
      rejectedTargets.push(target);
    }
  }

  if (rejectedTargets.length === 0) {
    const notes = [...new Set(partialTargets.map(({ notes }) => notes).filter((note) => note != null))].join(' ');
    return [
      {
        end,
        featureId: feature.id,
        message: messages.partiallySupported(
          feature.id,
          feature.name,
          formatTargets(partialTargets.map(({ target }) => target)),
          notes,
          mdnUrl ?? findMdnUrl(feature.id) ?? '',
        ),
        start,
      },
    ];
  }

  return [
    {
      end,
      featureId: feature.id,
      message: messages.rejected(
        feature.id,
        feature.name,
        formatTargets(unsupportedTargets),
        mdnUrl ?? findMdnUrl(feature.id) ?? '',
      ),
      start,
    },
  ];
}

const targetsCache = new Map<string, Target[]>();

function resolveTargets(options: Options, filename: string | undefined): Target[] {
  // Only cache explicit queries: when browserslist reads a config file, the
  // result can change while an editor session is running.
  const key =
    options.browserslist == null
      ? null
      : JSON.stringify([options.browserslist, filename == null ? null : path.dirname(filename)]);
  if (key != null) {
    const cached = targetsCache.get(key);
    if (cached != null) {
      return cached;
    }
  }

  let versions: string[];
  try {
    versions = browserslist(options.browserslist ?? null, { path: filename ?? false });
  } catch (error) {
    throw new CompatError('BROWSERSLIST', error instanceof Error ? error.message : String(error), { cause: error });
  }
  const targets = parseBrowsersListVersion(versions);

  if (key != null) {
    setBounded(targetsCache, key, targets, 100);
  }

  return targets;
}

/**
 * Lint a CSSTree stylesheet without depending on any specific linter.
 *
 * The AST must be parsed with positions enabled (`positions: true`), and
 * `code` must be the source text it was parsed from.
 */
export function lint(code: string, ast: StyleSheetLike, rawOptions?: unknown, context: LintContext = {}): Diagnostic[] {
  if ((ast as { type?: string }).type !== 'StyleSheet' || ast.loc == null || ast.loc.end.offset > code.length) {
    throw new CompatError(
      'INVALID_AST',
      'The stylesheet AST must be parsed from the given code with positions enabled (`positions: true`).',
    );
  }

  const options = parseOptions(rawOptions);
  const targets = resolveTargets(options, context.filename);
  const mediaSupport = getCompatIdentifier('at-rules.media')?.__compat?.support;
  const hasCssTarget = targets.some((target) => {
    return mediaSupport == null ? target.target.mdn !== 'nodejs' : mediaSupport[target.target.mdn] != null;
  });
  if (targets.length === 0 || !hasCssTarget) {
    throw new CompatError(
      'NO_TARGETS',
      `No supported browser targets were resolved from the browserslist query ${JSON.stringify(options.browserslist ?? 'defaults')}.`,
    );
  }

  const documentView = createDocumentView(code);
  // The public type is structural; the internal view is written against
  // css-tree's types, which both supported parsers are compatible with.
  const root = documentView.wrapRoot(ast as unknown as csstree.StyleSheet);

  const features = collectFeatures({
    container: root,
    ignoreFeatures: new Set(options.allow.features),
  });

  const seen = new Set<string>();
  const diagnostics = features
    .flatMap((feature) => diagnoseFeature(feature, targets, options))
    .filter((diagnostic) => {
      const key = JSON.stringify([diagnostic.start, diagnostic.end, diagnostic.featureId, diagnostic.message]);
      if (seen.has(key)) {
        return false;
      }
      seen.add(key);
      return true;
    });

  return diagnostics.sort((a, b) => {
    return a.start - b.start || a.end - b.end || a.message.localeCompare(b.message);
  });
}
