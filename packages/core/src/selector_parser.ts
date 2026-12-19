import * as csstree from '@eslint/css-tree';

import { CompatError } from '~/errors';
import { assertNestingDepth } from '~/limits';

export type WalkableNode = Node | Selector;

type BaseNode = {
  map: <T>(callback: (node: WalkableNode) => T) => T[];
  parent: WalkableNode | undefined;
  prev: () => Node | undefined;
  sourceEndIndex: number;
  sourceIndex: number;
  toString: () => string;
  type: string;
  value: string;
};

export type Attribute = BaseNode & {
  insensitive: boolean;
  raws: {
    insensitiveFlag?: string;
  };
  type: 'attribute';
};

export type ClassName = BaseNode & { type: 'class' };

export type Combinator = BaseNode & { type: 'combinator' };

export type Identifier = BaseNode & { type: 'id' };

export type Pseudo = BaseNode & {
  nodes: WalkableNode[];
  type: 'pseudo';
};

export type Tag = BaseNode & {
  namespace?: boolean | string;
  type: 'tag';
};

export type Universal = BaseNode & {
  namespace?: boolean | string;
  type: 'universal';
};

export type Raw = BaseNode & { type: 'raw' };

export type Nesting = BaseNode & { type: 'nesting' };

export type Node = Attribute | ClassName | Combinator | Identifier | Nesting | Pseudo | Raw | Tag | Universal;

export type Selector = BaseNode & {
  nodes: Node[];
  type: 'selector';
};

export type Root = {
  nodes: Selector[];
  walk: (callback: (node: Node | Selector) => unknown) => void;
};

const LEGACY_PSEUDO_ELEMENTS = new Set([':before', ':after', ':first-letter', ':first-line']);

export function isPseudoElement(node: Node): boolean {
  return (
    node.type === 'pseudo' && (node.value.startsWith('::') || LEGACY_PSEUDO_ELEMENTS.has(node.value.toLowerCase()))
  );
}

function requireLoc(node: csstree.CssNode): NonNullable<csstree.CssNode['loc']> {
  if (node.loc == null) {
    throw new CompatError(
      'INVALID_AST',
      'The stylesheet AST must be parsed with positions enabled (`positions: true`).',
    );
  }
  return node.loc;
}

function makeBase(
  type: string,
  value: string,
  node: csstree.CssNode,
  parent: WalkableNode | undefined,
  siblings: Node[],
  index: number,
  base: number,
): BaseNode {
  return {
    map<T>(callback: (node: WalkableNode) => T): T[] {
      const self = this as unknown as WalkableNode;
      if (self.type === 'pseudo') {
        return self.nodes.map(callback);
      }
      return [];
    },
    parent,
    prev: () => (index > 0 ? siblings[index - 1] : void 0),
    sourceEndIndex: requireLoc(node).end.offset - base,
    sourceIndex: requireLoc(node).start.offset - base,
    toString: () => csstree.generate(node),
    type,
    value,
  };
}

function appendSelectorList(
  list: csstree.SelectorList,
  parent: WalkableNode | undefined,
  target: WalkableNode[],
  base: number,
  depth: number,
): void {
  list.children.forEach((selector) => {
    target.push(convertSelector(selector as csstree.Selector, parent, base, depth));
  });
}

function convertPseudo(
  node: csstree.PseudoClassSelector | csstree.PseudoElementSelector,
  parent: WalkableNode | undefined,
  siblings: Node[],
  index: number,
  base: number,
  depth: number,
): Pseudo {
  assertNestingDepth(depth, 'CSS selector');
  const prefix = node.type === 'PseudoElementSelector' ? '::' : ':';
  // Pseudo-class and pseudo-element names are ASCII case-insensitive.
  const pseudo = makeBase(
    'pseudo',
    `${prefix}${node.name.toLowerCase()}`,
    node,
    parent,
    siblings,
    index,
    base,
  ) as Pseudo;
  const nodes: WalkableNode[] = [];

  if (node.children != null) {
    node.children.forEach((children) => {
      if (children.type === 'SelectorList') {
        appendSelectorList(children, pseudo, nodes, base, depth + 1);
      } else if (children.type === 'Selector') {
        nodes.push(convertSelector(children, pseudo, base, depth + 1));
      } else if (children.type === 'Nth' || children.type === 'Raw') {
        nodes.push({
          map: () => [],
          parent: pseudo,
          prev: () => void 0,
          sourceEndIndex: requireLoc(children).end.offset - base,
          sourceIndex: requireLoc(children).start.offset - base,
          toString: () => csstree.generate(children),
          type: 'raw',
          value: csstree.generate(children),
        });
      }
    });
  }

  pseudo.nodes = nodes;
  return pseudo;
}

function convertSelector(
  selector: csstree.Selector,
  parent: WalkableNode | undefined,
  base: number,
  depth: number,
): Selector {
  const rawChildren: csstree.CssNode[] = [];
  selector.children.forEach((child) => rawChildren.push(child));
  const nodes: Node[] = [];

  rawChildren.forEach((child, index) => {
    const node = convertNode(child, parent, nodes, index, base, depth);
    if (node != null) {
      nodes.push(node);
    }
  });

  return {
    map: () => [],
    nodes,
    parent,
    prev: () => void 0,
    sourceEndIndex: requireLoc(selector).end.offset - base,
    sourceIndex: requireLoc(selector).start.offset - base,
    toString: () => csstree.generate(selector),
    type: 'selector',
    value: csstree.generate(selector),
  };
}

function convertNode(
  child: csstree.CssNode,
  parent: WalkableNode | undefined,
  siblings: Node[],
  index: number,
  base: number,
  depth: number,
): Node | null {
  switch (child.type) {
    case 'TypeSelector': {
      const rawName = child.name;
      const separatorIndex = rawName.indexOf('|');
      const namespaceText = separatorIndex === -1 ? void 0 : rawName.slice(0, separatorIndex);
      const namespace = namespaceText === '' ? true : namespaceText;
      const localName = separatorIndex === -1 ? rawName : rawName.slice(separatorIndex + 1);
      const namespaceLength = separatorIndex === -1 ? 0 : separatorIndex + 1;

      if (localName === '*') {
        const identifier = makeBase('universal', '*', child, parent, siblings, index, base);
        identifier.sourceIndex += namespaceLength;
        return { ...identifier, namespace, type: 'universal' } as Universal;
      }

      const identifier = makeBase('tag', localName, child, parent, siblings, index, base);
      identifier.sourceIndex += namespaceLength;
      return { ...identifier, namespace, type: 'tag' } as Tag;
    }
    case 'IdSelector': {
      return { ...makeBase('id', child.name, child, parent, siblings, index, base), type: 'id' };
    }
    case 'ClassSelector': {
      return { ...makeBase('class', child.name, child, parent, siblings, index, base), type: 'class' };
    }
    case 'AttributeSelector': {
      const flag = child.flags ?? void 0;
      return {
        ...makeBase('attribute', child.name.name, child, parent, siblings, index, base),
        insensitive: flag?.toLowerCase() === 'i',
        raws: { insensitiveFlag: flag },
        type: 'attribute',
      } as Attribute;
    }
    case 'Combinator': {
      // A descendant combinator (whitespace) has no location of its own.
      const loc = child.loc;
      const previousEnd = siblings[index - 1]?.sourceEndIndex ?? 0;
      return {
        map: () => [],
        parent,
        prev: () => (index > 0 ? siblings[index - 1] : void 0),
        sourceEndIndex: loc == null ? previousEnd + 1 : loc.end.offset - base,
        sourceIndex: loc == null ? previousEnd : loc.start.offset - base,
        toString: () => csstree.generate(child),
        type: 'combinator',
        value: child.name === ' ' ? ' ' : child.name,
      };
    }
    case 'PseudoClassSelector':
    case 'PseudoElementSelector': {
      return convertPseudo(child, parent, siblings, index, base, depth);
    }
    case 'NestingSelector': {
      return {
        map: () => [],
        parent,
        prev: () => (index > 0 ? siblings[index - 1] : void 0),
        sourceEndIndex: requireLoc(child).end.offset - base,
        sourceIndex: requireLoc(child).start.offset - base,
        toString: () => '&',
        type: 'nesting',
        value: '&',
      };
    }
    case 'Raw': {
      return {
        map: () => [],
        parent,
        prev: () => (index > 0 ? siblings[index - 1] : void 0),
        sourceEndIndex: requireLoc(child).end.offset - base,
        sourceIndex: requireLoc(child).start.offset - base,
        toString: () => csstree.generate(child),
        type: 'raw',
        value: csstree.generate(child),
      };
    }
    default: {
      return null;
    }
  }
}

function walkSelector(selector: Selector, callback: (node: WalkableNode) => unknown, depth = 0): void {
  assertNestingDepth(depth, 'CSS selector');
  callback(selector);
  for (const node of selector.nodes) {
    callback(node);
    if (node.type === 'pseudo') {
      for (const child of node.nodes) {
        if (child.type === 'pseudo') {
          walkPseudo(child, callback, depth + 1);
        } else if (child.type === 'selector') {
          walkSelector(child, callback, depth + 1);
        } else {
          callback(child);
        }
      }
    }
  }
}

function walkPseudo(pseudo: Pseudo, callback: (node: WalkableNode) => unknown, depth = 0): void {
  assertNestingDepth(depth, 'CSS selector');
  callback(pseudo);
  for (const child of pseudo.nodes) {
    if (child.type === 'pseudo') {
      walkPseudo(child, callback, depth + 1);
    } else if (child.type === 'selector') {
      walkSelector(child, callback, depth + 1);
    } else {
      callback(child);
    }
  }
}

const selectorCache = new WeakMap<csstree.CssNode, { base: number; root: Root }>();

const selectorParser = () => ({
  ast(selector: csstree.SelectorList | string, base = 0): Root {
    let list: csstree.SelectorList;
    if (typeof selector === 'string') {
      try {
        list = csstree.parse(selector, { context: 'selectorList', positions: true }) as csstree.SelectorList;
      } catch (error) {
        if (error instanceof RangeError) {
          throw new CompatError('TOO_DEEP', 'The CSS selector is nested too deeply to process.', { cause: error });
        }
        return { nodes: [], walk: () => void 0 };
      }
    } else {
      const cached = selectorCache.get(selector);
      if (cached != null && cached.base === base) {
        return cached.root;
      }
      list = selector;
    }

    const nodes: Selector[] = [];
    list.children.forEach((item) => {
      nodes.push(convertSelector(item as csstree.Selector, void 0, base, 0));
    });

    const root: Root = {
      nodes,
      walk(callback) {
        for (const node of nodes) {
          walkSelector(node, callback);
        }
      },
    };

    if (typeof selector !== 'string') {
      selectorCache.set(selector, { base, root });
    }

    return root;
  },
});

export default selectorParser;
