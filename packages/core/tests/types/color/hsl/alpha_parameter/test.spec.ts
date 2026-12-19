/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['types.color.hsl.space_separated_parameters'] }, browserslist: 'chrome 64' }],
  reject: [
    {
      code: stripIndent`
        #id {
          color: hsl(360, 100%, 50%, 0.5);
        }
      `,
      line: 2,
      column: 10,
      endLine: 2,
      endColumn: 34,
      message: messages.rejected(
        'types.color.hsl.alpha_parameter',
        'Alpha parameter passed to hsl()',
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
        'types.color.hsl.alpha_parameter',
        'Alpha parameter passed to hsl()',
        'Chrome 64',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/hsl',
      ),
    },
  ],
});
