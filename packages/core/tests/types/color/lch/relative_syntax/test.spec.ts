/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 118' }],
  reject: [
    {
      code: stripIndent`
        #id {
          color: lch(from red l c h);
        }
      `,
      line: 2,
      column: 10,
      endLine: 2,
      endColumn: 29,
      message: messages.rejected(
        'types.color.lch.relative_syntax',
        'Relative color syntax of lch()',
        'Chrome 118',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/lch',
      ),
    },
  ],
});
