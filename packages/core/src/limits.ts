import { CompatError } from '~/errors';

export const MAX_NESTING_DEPTH = 256;

export function assertNestingDepth(depth: number, what: string): void {
  if (depth > MAX_NESTING_DEPTH) {
    throw new CompatError('TOO_DEEP', `The ${what} is nested more than ${String(MAX_NESTING_DEPTH)} levels deep.`);
  }
}

type ChildList = {
  forEach: (callback: (child: unknown) => void) => void;
};

/**
 * Iteratively check the depth of an AST before handing it to recursive
 * CSSTree helpers such as `walk()` or `generate()`.
 */
export function assertAstNestingDepth(root: unknown, what: string): void {
  const stack: Array<{ depth: number; node: unknown }> = [{ depth: 0, node: root }];
  const visited = new WeakSet();

  while (stack.length > 0) {
    const item = stack.pop();
    if (item == null) {
      break;
    }
    assertNestingDepth(item.depth, what);

    if (item.node == null || typeof item.node !== 'object') {
      continue;
    }
    if (visited.has(item.node)) {
      continue;
    }
    visited.add(item.node);

    if (Array.isArray(item.node)) {
      for (const child of item.node) {
        stack.push({ depth: item.depth, node: child });
      }
      continue;
    }

    const record = item.node as Record<string, unknown>;

    // A node: every property can hold another node (`value`, `prelude`,
    // `block`, `left`, `middle`, `right`, ...), not just `children`.
    if (typeof record['type'] === 'string') {
      for (const child of Object.values(record)) {
        stack.push({ depth: item.depth + 1, node: child });
      }
      continue;
    }

    // A CSSTree List.
    const list = item.node as ChildList;
    if (typeof list.forEach === 'function') {
      list.forEach((child) => {
        stack.push({ depth: item.depth, node: child });
      });
      continue;
    }

    // Plain objects such as `loc`: keep the same depth.
    for (const child of Object.values(record)) {
      stack.push({ depth: item.depth, node: child });
    }
  }
}
