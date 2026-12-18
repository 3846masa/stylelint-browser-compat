import type { BrowserName } from '@mdn/browser-compat-data';

import type { Container, DocumentNode } from '~/document';

export type TargetInfo = {
  browserslist: string;
  mdn: BrowserName;
  name: string;
};

export type Target = {
  target: TargetInfo;
  version: number;
  versionString: string;
};

export type Feature = {
  endIndex: number;
  id: string;
  index: number;
  layoutContext?: 'flex' | 'grid' | 'unknown';
  name: string;
  node: DocumentNode;
  prefix?: string;
};

export type Diagnostic = {
  end: number;
  featureId: string;
  message: string;
  start: number;
};

/**
 * Callback used by at-rule collectors to walk nested style rules without
 * importing the top-level collector (which would create a module cycle).
 */
export type CollectChildren = (params: {
  container: Container;
  context?: CollectContext | undefined;
  ignoreFeatures: Set<string>;
}) => Feature[];

/**
 * Layout context propagated while walking the document tree.
 */
export type CollectContext = {
  display?: string;
  languages?: string[];
  media?: number;
  multicol?: boolean;
  paged?: boolean;
  subjectTags?: string[];
  svg?: boolean;
  transitionProperties?: string[];
  writingMode?: string;
};
