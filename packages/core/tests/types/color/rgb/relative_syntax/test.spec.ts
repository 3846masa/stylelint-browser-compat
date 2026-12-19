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
          color: rgb(from red r g b);
        }
      `,
      line: 2,
      column: 10,
      endLine: 2,
      endColumn: 29,
      message: messages.partiallySupported(
        'types.color.rgb.relative_syntax',
        'Relative color syntax of rgb()',
        'Chrome 121',
        'Channel values incorrectly resolve to numbers between 0-1 rather than 0-255. As a result, channel value calculations require values to be specified as decimal percentage equivalents (e.g. 0.3 for 30%, which would be equivalent to a 76.5 <code>&lt;number&gt;</code> value).',
        '<a href="https://crbug.com/41490327">bug 41490327</a>. See https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/rgb',
      ),
    },
  ],
});
