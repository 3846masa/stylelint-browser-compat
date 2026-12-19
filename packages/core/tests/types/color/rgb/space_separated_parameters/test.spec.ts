/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['types.color.rgb.alpha_parameter'] }, browserslist: 'chrome 64' }],
  reject: [
    {
      code: stripIndent`
        #id {
          color: rgb(255 255 255);
        }
      `,
      line: 2,
      column: 10,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'types.color.rgb.space_separated_parameters',
        'Space-separated rgb() parameters',
        'Chrome 64',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/rgb',
      ),
    },
    {
      code: stripIndent`
        #id {
          color: rgb(255 255 255 / 0.5);
        }
      `,
      line: 2,
      column: 10,
      endLine: 2,
      endColumn: 32,
      message: messages.rejected(
        'types.color.rgb.space_separated_parameters',
        'Space-separated rgb() parameters',
        'Chrome 64',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/rgb',
      ),
    },
  ],
});
