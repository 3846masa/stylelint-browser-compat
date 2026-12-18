/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['types.overflow'],
      },
      browserslist: 'chrome 42',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { overflow: overlay; }
      `,
      line: 1,
      column: 17,
      endLine: 1,
      endColumn: 24,
      message: messages.partiallySupported(
        'types.overflow.overlay',
        '"overlay" value for overflow',
        'Chrome 42',
        'Before version 114, the <code>overlay</code> keyword caused non-standard behavior, allowing scrollbars to overlay content without taking up layout space. From version 114, the keyword aliases to the standard <code>auto</code> keyword.',
        '<a href="https://crbug.com/40444262">bug 40444262</a>. See https://developer.mozilla.org/docs/Web/CSS/Reference/Values/overflow_value',
      ),
    },
  ],
});
