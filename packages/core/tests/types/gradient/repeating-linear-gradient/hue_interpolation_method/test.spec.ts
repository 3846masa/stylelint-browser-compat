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
        features: ['types', 'types.gradient', 'types.gradient.repeating-linear-gradient'],
      },
      browserslist: 'chrome 87',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { background-image: repeating-linear-gradient(in hsl longer hue, red, blue); }
      `,
      line: 1,
      column: 51,
      endLine: 1,
      endColumn: 57,
      message: messages.rejected(
        'types.gradient.repeating-linear-gradient.interpolation_color_space',
        'Interpolation color space for repeating-linear-gradient',
        'Chrome 87. See https://developer.mozilla.org/docs/Web/CSS/Reference/Values/gradient/repeating-linear-gradient',
        '',
      ),
    },
    {
      code: stripIndent`
        #id { background-image: repeating-linear-gradient(in hsl longer hue, red, blue); }
      `,
      line: 1,
      column: 58,
      endLine: 1,
      endColumn: 68,
      message: messages.rejected(
        'types.gradient.repeating-linear-gradient.hue_interpolation_method',
        'Hue interpolation method for repeating-linear-gradient',
        'Chrome 87. See https://developer.mozilla.org/docs/Web/CSS/Reference/Values/gradient/repeating-linear-gradient',
        '',
      ),
    },
  ],
});
