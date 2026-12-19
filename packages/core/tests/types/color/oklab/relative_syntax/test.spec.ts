/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 121' }],
  reject: [
    {
      code: stripIndent`
        #id {
          color: oklab(from red l a b);
        }
      `,
      line: 2,
      column: 10,
      endLine: 2,
      endColumn: 31,
      message: messages.partiallySupported(
        'types.color.oklab.relative_syntax',
        'Relative color syntax of oklab()',
        'Chrome 121',
        '<code>l</code> channel values incorrectly resolve to numbers between 0-100 rather than 0-1. As a result, channel value calculations require <code>l</code> values to be specified as percentage numbers without units (e.g. 20 for 0.2).',
        '<a href="https://crbug.com/40940488">bug 40940488</a>. See https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/oklab',
      ),
    },
  ],
});
