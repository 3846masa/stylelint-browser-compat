import * as csstree from '@eslint/css-tree';
import type { Atrule as CssAtrule, Declaration as CssDeclaration, Rule as CssRule } from '@eslint/css-tree';

import { CompatError } from '~/errors';
import { assertAstNestingDepth, assertNestingDepth } from '~/limits';

type BaseNode<T extends csstree.CssNode> = {
  cssNode: T;
  source: string;
  startOffset: number;
};

export type Declaration = BaseNode<CssDeclaration> & {
  important?:
    | {
        endIndex: number;
        index: number;
      }
    | undefined;
  prop: string;
  type: 'decl';
  value: string;
  valueNode: csstree.Raw | csstree.Value;
  valueStartIndex: number;
};

export type Rule = BaseNode<CssRule> & {
  each: (callback: (node: DocumentNode, index: number) => unknown) => void;
  nodes: DocumentNode[];
  prelude: csstree.Raw | csstree.SelectorList;
  selector: string;
  type: 'rule';
};

export type AtRule = BaseNode<CssAtrule> & {
  each: (callback: (node: DocumentNode, index: number) => unknown) => void;
  name: string;
  nodes?: DocumentNode[];
  prelude: csstree.CssNode | null;
  type: 'atrule';
  walkDecls: (callback: (declaration: Declaration, index: number) => unknown) => void;
};

export type DocumentNode = AtRule | Declaration | Rule;

export type Container = AtRule | Root | Rule;

export type Root = {
  each: (callback: (node: DocumentNode, index: number) => unknown) => void;
  nodes: DocumentNode[];
  startOffset: 0;
  type: 'root';
};

/**
 * postcss-like view of the CSSTree AST used by the feature collectors.
 *
 * The collectors were originally written against postcss nodes. This module
 * keeps their detection logic untouched while the document itself is parsed
 * and walked by CSSTree.
 */
function requireLoc(node: csstree.CssNode): NonNullable<csstree.CssNode['loc']> {
  if (node.loc == null) {
    throw new CompatError(
      'INVALID_AST',
      'The stylesheet AST must be parsed with positions enabled (`positions: true`).',
    );
  }
  return node.loc;
}

class SourceView {
  constructor(protected readonly source: string) {}

  protected slice(node: csstree.CssNode): string {
    if (node.loc != null) {
      return this.source.slice(node.loc.start.offset, node.loc.end.offset);
    }

    assertAstNestingDepth(node, 'CSS node');
    try {
      return csstree.generate(node);
    } catch (error) {
      if (error instanceof RangeError) {
        throw new CompatError('TOO_DEEP', 'The CSS is nested too deeply to process.', { cause: error });
      }
      throw error;
    }
  }
}

export class DocumentView extends SourceView {
  private eachNodes<T>(nodes: T[], callback: (node: T, index: number) => unknown): void {
    for (const [index, node] of nodes.entries()) {
      if (callback(node, index) === false) {
        return;
      }
    }
  }

  wrap(node: csstree.CssNode, depth = 0): DocumentNode | null {
    assertNestingDepth(depth, 'stylesheet');

    switch (node.type) {
      case 'Atrule': {
        return this.wrapAtRule(node, depth);
      }
      case 'Declaration': {
        return this.wrapDeclaration(node);
      }
      case 'Rule': {
        return this.wrapRule(node, depth);
      }
      default: {
        return null;
      }
    }
  }

  wrapAtRule(cssNode: CssAtrule, depth: number): AtRule {
    const loc = requireLoc(cssNode);
    const children = this.wrapChildren(cssNode.block?.children, depth + 1);

    const node: AtRule = {
      cssNode,
      each: (callback) => {
        this.eachNodes(children, callback);
      },
      // At-rule names are ASCII case-insensitive in CSS.
      name: cssNode.name.toLowerCase(),
      ...(cssNode.block == null ? {} : { nodes: children }),
      prelude: cssNode.prelude ?? null,
      source: this.source,
      startOffset: loc.start.offset,
      type: 'atrule',
      walkDecls: (callback) => {
        let index = 0;
        csstree.walk(cssNode, (child) => {
          if (child.type !== 'Declaration') {
            return;
          }
          callback(this.wrapDeclaration(child), index);
          index += 1;
        });
      },
    };
    return node;
  }

  wrapChildren(children: csstree.List<csstree.CssNode> | undefined, depth: number): DocumentNode[] {
    if (children == null) {
      return [];
    }
    const nodes: DocumentNode[] = [];
    children.forEach((child) => {
      const node = this.wrap(child, depth);
      if (node != null) {
        nodes.push(node);
      }
    });
    return nodes;
  }

  wrapDeclaration(cssNode: CssDeclaration): Declaration {
    const loc = requireLoc(cssNode);
    const valueLoc = requireLoc(cssNode.value);
    const startOffset = loc.start.offset;
    const valueStart = valueLoc.start.offset;
    const valueEnd = valueLoc.end.offset;

    let important: Declaration['important'];
    if (cssNode.important) {
      important = {
        endIndex: loc.end.offset - startOffset,
        index: valueEnd - startOffset,
      };
    }

    // Standard property names are ASCII case-insensitive; custom properties
    // (`--Foo`) are case-sensitive and must keep their original spelling.
    const prop = cssNode.property.startsWith('--') ? cssNode.property : cssNode.property.toLowerCase();

    return {
      cssNode,
      important,
      prop,
      source: this.source,
      startOffset,
      type: 'decl',
      value: this.slice(cssNode.value),
      valueNode: cssNode.value,
      valueStartIndex: valueStart - startOffset,
    };
  }

  wrapRoot(cssNode: csstree.StyleSheet): Root {
    const children = this.wrapChildren(cssNode.children, 0);
    return {
      each: (callback) => {
        this.eachNodes(children, callback);
      },
      nodes: children,
      startOffset: 0,
      type: 'root',
    };
  }

  wrapRule(cssNode: CssRule, depth: number): Rule {
    const loc = requireLoc(cssNode);
    const children = this.wrapChildren(cssNode.block.children, depth + 1);
    return {
      cssNode,
      each: (callback) => {
        this.eachNodes(children, callback);
      },
      nodes: children,
      prelude: cssNode.prelude,
      selector: this.slice(cssNode.prelude),
      source: this.source,
      startOffset: loc.start.offset,
      type: 'rule',
    };
  }
}

export function createDocumentView(source: string): DocumentView {
  return new DocumentView(source);
}
