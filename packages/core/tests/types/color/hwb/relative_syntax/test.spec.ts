/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 124' }],
  reject: [
    {
      code: stripIndent`
        #id {
          color: hwb(from red h w b);
        }
      `,
      line: 2,
      column: 10,
      endLine: 2,
      endColumn: 29,
      message: messages.partiallySupported(
        'types.color.hwb.relative_syntax',
        'Relative color syntax of hwb()',
        'Chrome 124',
        '<code>w</code> and <code>b</code> channel values incorrectly resolve to numbers between 0-1 rather than 0-100. As a result, channel value calculations require <code>w</code> and <code>b</code> values to be specified as decimal percentage equivalents (e.g. 0.2 for 20%).',
        '<a href="https://crbug.com/330096624">bug 330096624</a>. See https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/hwb',
      ),
    },
  ],
});
