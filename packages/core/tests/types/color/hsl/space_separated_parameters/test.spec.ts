/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['types.color.hsl.alpha_parameter'] }, browserslist: 'chrome 64' }],
  reject: [
    {
      code: stripIndent`
        #id {
          color: hsl(360 100% 50%);
        }
      `,
      line: 2,
      column: 10,
      endLine: 2,
      endColumn: 27,
      message: messages.rejected(
        'types.color.hsl.space_separated_parameters',
        'Space-separated hsl() parameters',
        'Chrome 64',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/hsl',
      ),
    },
    {
      code: stripIndent`
        #id {
          color: hsl(360 100% 50% / 0.5);
        }
      `,
      line: 2,
      column: 10,
      endLine: 2,
      endColumn: 33,
      message: messages.rejected(
        'types.color.hsl.space_separated_parameters',
        'Space-separated hsl() parameters',
        'Chrome 64',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/hsl',
      ),
    },
  ],
});
