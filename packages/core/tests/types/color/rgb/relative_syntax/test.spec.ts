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
      message: messages.rejected(
        'types.color.rgb.relative_syntax',
        'Relative color syntax of rgb()',
        'Chrome 121',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/rgb',
      ),
    },
  ],
});
