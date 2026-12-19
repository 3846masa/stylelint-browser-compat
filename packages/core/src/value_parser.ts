import * as csstree from '@eslint/css-tree';

import { CompatError } from '~/errors';
import { assertNestingDepth } from '~/limits';

export type WordNode = {
  rawValue: string;
  sourceEndIndex: number;
  sourceIndex: number;
  type: 'word';
  value: string;
};

export type FunctionNode = {
  after: string;
  before: string;
  nodes: Node[];
  rawValue: string;
  sourceEndIndex: number;
  sourceIndex: number;
  type: 'function';
  unclosed?: boolean;
  value: string;
};

export type DivNode = {
  after: string;
  before: string;
  sourceEndIndex: number;
  sourceIndex: number;
  type: 'div';
  value: string;
};

export type SpaceNode = {
  sourceEndIndex: number;
  sourceIndex: number;
  type: 'space';
  value: string;
};

export type StringNode = {
  quote: string;
  sourceEndIndex: number;
  sourceIndex: number;
  type: 'string';
  unclosed?: boolean;
  value: string;
};

export type UnicodeRangeNode = {
  sourceEndIndex: number;
  sourceIndex: number;
  type: 'unicode-range';
  value: string;
};

export type CommentNode = {
  sourceEndIndex: number;
  sourceIndex: number;
  type: 'comment';
  unclosed?: boolean;
  value: string;
};

export type Node = CommentNode | DivNode | FunctionNode | SpaceNode | StringNode | UnicodeRangeNode | WordNode;

export type ParsedValue = {
  nodes: Node[];
  toString: () => string;
};

export type Dimension = {
  number: string;
  unit: string;
};

const DIV_VALUES = new Set([',', '/', ':']);

type ConvertContext = {
  base: number;
  bounds: { end: number; start: number };
  depth: number;
  inCalc: boolean;
};

/**
 * Normalise CSS names for matching. CSS is ASCII case-insensitive except for
 * custom property names and custom idents, which start with `--`.
 */
function normalizeName(name: string): string {
  return name.startsWith('--') ? name : name.toLowerCase();
}

function safeGenerate(node: csstree.CssNode): string {
  try {
    return csstree.generate(node);
  } catch (error) {
    if (error instanceof RangeError) {
      throw new CompatError('TOO_DEEP', 'The CSS value is nested too deeply to process.', { cause: error });
    }
    throw error;
  }
}

function nodeValue(node: csstree.CssNode): string {
  switch (node.type) {
    case 'Dimension': {
      return node.value + node.unit;
    }
    case 'Hash': {
      return `#${node.value}`;
    }
    case 'Identifier': {
      return normalizeName(node.name);
    }
    case 'Number': {
      return node.value;
    }
    case 'Percentage': {
      return `${node.value}%`;
    }
    default: {
      return safeGenerate(node);
    }
  }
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

function convertNodes(children: csstree.List<csstree.CssNode>, context: ConvertContext): Node[] {
  const { base, bounds, depth, inCalc } = context;
  assertNestingDepth(depth, 'CSS value');
  const nodes: Node[] = [];
  let cursor = bounds.start;

  const pushSpace = (from: number, to: number): void => {
    if (to > from) {
      nodes.push({ sourceEndIndex: to, sourceIndex: from, type: 'space', value: ' ' });
    }
  };

  children.forEach((child) => {
    const loc = requireLoc(child);
    const start = loc.start.offset - base;
    const end = loc.end.offset - base;
    pushSpace(cursor, start);
    cursor = end;

    switch (child.type) {
      case 'WhiteSpace': {
        nodes.push({ sourceEndIndex: end, sourceIndex: start, type: 'space', value: ' ' });
        break;
      }
      case 'Operator': {
        const trimmed = child.value.trim();
        if (inCalc && (trimmed === '/' || trimmed === '*')) {
          nodes.push({ rawValue: trimmed, sourceEndIndex: end, sourceIndex: start, type: 'word', value: trimmed });
        } else if (DIV_VALUES.has(trimmed)) {
          nodes.push({ after: '', before: '', sourceEndIndex: end, sourceIndex: start, type: 'div', value: trimmed });
        } else {
          nodes.push({ rawValue: trimmed, sourceEndIndex: end, sourceIndex: start, type: 'word', value: trimmed });
        }
        break;
      }
      case 'Function': {
        const childIsCalc = child.name.toLowerCase() === 'calc';
        let childNodes = convertNodes(child.children, {
          base,
          bounds: { end: end - 1, start: start + child.name.length + 1 },
          depth: depth + 1,
          inCalc: childIsCalc,
        });
        let before = '';
        let after = '';

        if (childNodes[0]?.type === 'space') {
          before = childNodes[0].value;
          childNodes = childNodes.slice(1);
        }
        if (childNodes.at(-1)?.type === 'space') {
          after = childNodes.at(-1)?.value ?? '';
          childNodes = childNodes.slice(0, -1);
        }

        nodes.push({
          after,
          before,
          nodes: absorbSpaces(childNodes, { inCalc: childIsCalc }),
          rawValue: child.name,
          sourceEndIndex: end,
          sourceIndex: start,
          type: 'function',
          value: normalizeName(child.name),
        });
        break;
      }
      case 'Parentheses': {
        let childNodes = convertNodes(child.children, {
          base,
          bounds: { end: end - 1, start: start + 1 },
          depth: depth + 1,
          inCalc: false,
        });
        let before = '';
        let after = '';

        if (childNodes[0]?.type === 'space') {
          before = childNodes[0].value;
          childNodes = childNodes.slice(1);
        }
        if (childNodes.at(-1)?.type === 'space') {
          after = childNodes.at(-1)?.value ?? '';
          childNodes = childNodes.slice(0, -1);
        }

        nodes.push({
          after,
          before,
          nodes: absorbSpaces(childNodes, { inCalc: false }),
          rawValue: '',
          sourceEndIndex: end,
          sourceIndex: start,
          type: 'function',
          value: '',
        });
        break;
      }
      case 'String': {
        nodes.push({
          quote: '"',
          sourceEndIndex: end,
          sourceIndex: start,
          type: 'string',
          value: child.value,
        });
        break;
      }
      case 'Url': {
        const raw = child.value;
        const leading = raw.length - raw.trimStart().length;
        const trailing = raw.length - raw.trimEnd().length;
        const trimmed = raw.trim();

        nodes.push({
          after: '',
          before: '',
          nodes: [
            {
              rawValue: trimmed,
              sourceEndIndex: Math.max(start, end - 1 - trailing),
              sourceIndex: Math.min(start + 4 + leading, end),
              type: 'word',
              value: trimmed,
            },
          ],
          rawValue: 'url',
          sourceEndIndex: end,
          sourceIndex: start,
          type: 'function',
          value: 'url',
        });
        break;
      }
      case 'Brackets': {
        const generated = safeGenerate(child);
        nodes.push({ rawValue: generated, sourceEndIndex: end, sourceIndex: start, type: 'word', value: generated });
        break;
      }
      case 'UnicodeRange': {
        nodes.push({ sourceEndIndex: end, sourceIndex: start, type: 'unicode-range', value: child.value });
        break;
      }
      default: {
        nodes.push({
          rawValue: csstree.generate(child),
          sourceEndIndex: end,
          sourceIndex: start,
          type: 'word',
          value: nodeValue(child),
        });
      }
    }
  });

  pushSpace(cursor, bounds.end);

  return absorbSpaces(nodes, { inCalc });
}

/**
 * postcss-value-parser stores whitespace around dividers on the divider node
 * itself. Mirror that so the collectors see the same node sequence.
 */
function absorbSpaces(nodes: Node[], context: { inCalc: boolean }): Node[] {
  const result: Node[] = [];

  for (const [index, node] of nodes.entries()) {
    if (node.type !== 'space') {
      result.push(node);
      continue;
    }

    const previous = result.at(-1);
    if (previous?.type === 'div') {
      previous.after += node.value;
      previous.sourceEndIndex = node.sourceEndIndex;
      continue;
    }

    const next = nodes[index + 1];
    if (next?.type === 'div' && (next.value !== '/' || !context.inCalc)) {
      next.before = node.value + next.before;
      next.sourceIndex = node.sourceIndex;
      continue;
    }

    result.push(node);
  }

  return result;
}

/**
 * Lenient fallback for values CSSTree refuses to parse (for example a bare
 * "%" inside attr()). It follows the same token model as the main converter.
 */
/**
 * CSSTree recovers unclosed functions, but the AST does not record that. Use
 * the original text to mark them when it is available.
 */
function markUnclosed(nodes: Node[], source: string): void {
  for (const node of nodes) {
    if (node.type !== 'function') {
      continue;
    }
    if (source[node.sourceEndIndex - 1] !== ')') {
      node.unclosed = true;
    }
    markUnclosed(node.nodes, source);
  }
}

function fallbackNodes(input: string): Node[] {
  let pos = 0;

  function parseUntilParen(depth = 0): Node[] {
    assertNestingDepth(depth, 'CSS value');
    const nodes: Node[] = [];

    while (pos < input.length) {
      const char = input[pos] as string;

      if (char === ')') {
        pos += 1;
        return absorbSpaces(nodes, { inCalc: false });
      }

      if (char === '(') {
        pos += 1;
        const children = parseUntilParen(depth + 1);
        const previous = nodes.pop();
        const start = previous?.sourceIndex ?? pos - 1;
        const closed = input[pos - 1] === ')';
        nodes.push({
          after: '',
          before: '',
          nodes: children,
          rawValue: previous?.type === 'word' ? previous.rawValue : '',
          sourceEndIndex: pos,
          sourceIndex: start,
          type: 'function',
          ...(closed ? {} : { unclosed: true }),
          value: previous?.type === 'word' ? previous.value : '',
        });
        continue;
      }

      if (/\s/.test(char)) {
        const start = pos;
        while (pos < input.length && /\s/.test(input[pos] as string)) {
          pos += 1;
        }
        nodes.push({ sourceEndIndex: pos, sourceIndex: start, type: 'space', value: input.slice(start, pos) });
        continue;
      }

      if (char === '"' || char === "'") {
        const start = pos;
        pos += 1;
        while (pos < input.length && input[pos] !== char) {
          pos += input[pos] === '\\' ? 2 : 1;
        }
        pos = Math.min(pos + 1, input.length);
        nodes.push({
          quote: char,
          sourceEndIndex: pos,
          sourceIndex: start,
          type: 'string',
          value: input.slice(start + 1, Math.max(start + 1, pos - 1)),
        });
        continue;
      }

      if (input.startsWith('/*', pos)) {
        const start = pos;
        const close = input.indexOf('*/', pos + 2);
        pos = close === -1 ? input.length : close + 2;
        nodes.push({
          sourceEndIndex: pos,
          sourceIndex: start,
          type: 'comment',
          unclosed: close === -1,
          value: close === -1 ? input.slice(start + 2) : input.slice(start + 2, close),
        });
        continue;
      }

      if (char === ',' || char === '/' || char === ':') {
        nodes.push({
          after: '',
          before: '',
          sourceEndIndex: pos + 1,
          sourceIndex: pos,
          type: 'div',
          value: char,
        });
        pos += 1;
        continue;
      }

      const start = pos;
      while (pos < input.length && !/[\s"',:()/]/.test(input[pos] as string)) {
        pos += 1;
      }
      const value = input.slice(start, pos);
      nodes.push({
        rawValue: value,
        sourceEndIndex: pos,
        sourceIndex: start,
        type: 'word',
        value: normalizeName(value),
      });
    }

    return absorbSpaces(nodes, { inCalc: false });
  }

  const nodes: Node[] = [];
  while (pos < input.length) {
    for (const node of parseUntilParen()) {
      nodes.push(node);
    }
  }
  return absorbSpaces(nodes, { inCalc: false });
}

export function unit(value: string): Dimension | false {
  let pos = 0;
  const length = value.length;
  let code: number;
  let nextCode: number;
  let nextNextCode: number;

  if (length === 0 || !likeNumber(value)) {
    return false;
  }

  code = value.charCodeAt(pos);
  if (code === plus || code === minus) {
    pos += 1;
  }

  while (pos < length) {
    code = value.charCodeAt(pos);
    if (code < 48 || code > 57) {
      break;
    }
    pos += 1;
  }

  code = value.charCodeAt(pos);
  nextCode = value.charCodeAt(pos + 1);

  if (code === dot && nextCode >= 48 && nextCode <= 57) {
    pos += 2;
    while (pos < length) {
      code = value.charCodeAt(pos);
      if (code < 48 || code > 57) {
        break;
      }
      pos += 1;
    }
  }

  code = value.charCodeAt(pos);
  nextCode = value.charCodeAt(pos + 1);
  nextNextCode = value.charCodeAt(pos + 2);

  if (
    (code === exp || code === EXP) &&
    ((nextCode >= 48 && nextCode <= 57) ||
      ((nextCode === plus || nextCode === minus) && nextNextCode >= 48 && nextNextCode <= 57))
  ) {
    pos += nextCode === plus || nextCode === minus ? 3 : 2;
    while (pos < length) {
      code = value.charCodeAt(pos);
      if (code < 48 || code > 57) {
        break;
      }
      pos += 1;
    }
  }

  return {
    number: value.slice(0, pos),
    unit: value.slice(pos),
  };
}

// The following helpers are forked from postcss-value-parser (MIT).
// https://github.com/TrySound/postcss-value-parser/blob/4.2.0/lib/unit.js
const minus = '-'.charCodeAt(0);
const plus = '+'.charCodeAt(0);
const dot = '.'.charCodeAt(0);
const exp = 'e'.charCodeAt(0);
const EXP = 'E'.charCodeAt(0);

function likeNumber(value: string): boolean {
  const code = value.charCodeAt(0);
  let nextCode: number;

  if (code === plus || code === minus) {
    nextCode = value.charCodeAt(1);
    if (nextCode >= 48 && nextCode <= 57) {
      return true;
    }
    const nextNextCode = value.charCodeAt(2);
    if (nextCode === dot && nextNextCode >= 48 && nextNextCode <= 57) {
      return true;
    }
    return false;
  }

  if (code === dot) {
    nextCode = value.charCodeAt(1);
    return nextCode >= 48 && nextCode <= 57;
  }

  return code >= 48 && code <= 57;
}

// https://github.com/TrySound/postcss-value-parser/blob/4.2.0/lib/walk.js
export function walk(
  nodes: Node[],
  callback: (node: Node, index: number, nodes: Node[]) => unknown,
  bubble?: boolean,
): void {
  for (let index = 0; index < nodes.length; index += 1) {
    const node = nodes[index] as Node;
    let result: unknown;
    if (!bubble) {
      result = callback(node, index, nodes);
    }

    if (result !== false && node.type === 'function' && Array.isArray(node.nodes)) {
      walk(node.nodes, callback, bubble);
    }

    if (bubble) {
      callback(node, index, nodes);
    }
  }
}

export function stringify(nodes: Node[]): string {
  return nodes.map((node) => stringifyNode(node)).join('');
}

function stringifyNode(node: Node): string {
  switch (node.type) {
    case 'word':
    case 'space': {
      return node.value;
    }
    case 'string': {
      const quote = node.quote || '';
      return quote + node.value + (node.unclosed ? '' : quote);
    }
    case 'comment': {
      return '/*' + node.value + (node.unclosed ? '' : '*/');
    }
    case 'div': {
      return (node.before || '') + node.value + (node.after || '');
    }
    default: {
      if ('nodes' in node && Array.isArray(node.nodes)) {
        const inner = stringify(node.nodes);
        return node.value + '(' + (node.before || '') + inner + (node.after || '') + (node.unclosed ? '' : ')');
      }
      return node.value;
    }
  }
}

/**
 * Parse a CSS value AST while exposing the node shape that the feature
 * collectors were written against. Indices are relative to the value start and
 * are derived from the AST positions, so they stay exact without the source.
 */
export default function valueParser(value: csstree.Raw | csstree.Value): ParsedValue {
  if (value.type === 'Raw') {
    try {
      const parsed = csstree.parse(value.value, { context: 'value', positions: true }) as csstree.Value;
      const nodes = convertNodes(parsed.children, {
        base: 0,
        bounds: { end: value.value.length, start: 0 },
        depth: 0,
        inCalc: false,
      });
      markUnclosed(nodes, value.value);

      return {
        nodes,
        toString: () => stringify(nodes),
      };
    } catch (error) {
      if (error instanceof CompatError) {
        throw error;
      }
      const nodes = fallbackNodes(value.value);
      return {
        nodes,
        toString: () => stringify(nodes),
      };
    }
  }

  const loc = requireLoc(value);
  const base = loc.start.offset;
  const nodes = convertNodes(value.children, {
    base,
    bounds: { end: loc.end.offset - base, start: 0 },
    depth: 0,
    inCalc: false,
  });

  return {
    nodes,
    toString: () => stringify(nodes),
  };
}
