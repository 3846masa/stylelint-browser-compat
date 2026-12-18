/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['types', 'types.gradient', 'types.gradient.linear-gradient'],
      },
      browserslist: 'chrome 87',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { background-image: linear-gradient(in hsl longer hue, red, blue); }
      `,
      line: 1,
      column: 41,
      endLine: 1,
      endColumn: 47,
      message: messages.rejected(
        'types.gradient.linear-gradient.interpolation_color_space',
        'Interpolation color space for linear-gradient',
        'Chrome 87. See https://developer.mozilla.org/docs/Web/CSS/Reference/Values/gradient/linear-gradient',
        '',
      ),
    },
    {
      code: stripIndent`
        #id { background-image: linear-gradient(in hsl longer hue, red, blue); }
      `,
      line: 1,
      column: 48,
      endLine: 1,
      endColumn: 58,
      message: messages.rejected(
        'types.gradient.linear-gradient.hue_interpolation_method',
        'Hue interpolation method for linear-gradient',
        'Chrome 87. See https://developer.mozilla.org/docs/Web/CSS/Reference/Values/gradient/linear-gradient',
        '',
      ),
    },
  ],
});
