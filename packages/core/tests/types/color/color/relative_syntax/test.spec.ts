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
          color: color(from red srgb r g b);
        }
      `,
      line: 2,
      column: 10,
      endLine: 2,
      endColumn: 36,
      message: messages.rejected(
        'types.color.color.relative_syntax',
        'Relative color syntax of color()',
        'Chrome 118',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color',
      ),
    },
  ],
});
