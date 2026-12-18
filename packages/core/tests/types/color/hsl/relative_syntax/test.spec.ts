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
          color: hsl(from red h s l);
        }
      `,
      line: 2,
      column: 10,
      endLine: 2,
      endColumn: 29,
      message: messages.rejected(
        'types.color.hsl.relative_syntax',
        'Relative color syntax of hsl()',
        'Chrome 124',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/hsl',
      ),
    },
  ],
});
