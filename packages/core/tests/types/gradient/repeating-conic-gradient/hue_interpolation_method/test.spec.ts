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
        features: ['types', 'types.gradient', 'types.gradient.repeating-conic-gradient'],
      },
      browserslist: 'chrome 42',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { background-image: repeating-conic-gradient(in hsl longer hue, red, blue); }
      `,
      line: 1,
      column: 50,
      endLine: 1,
      endColumn: 56,
      message: messages.rejected(
        'types.gradient.repeating-conic-gradient.interpolation_color_space',
        'Interpolation color space for repeating-conic-gradient',
        'Chrome 42. See https://developer.mozilla.org/docs/Web/CSS/Reference/Values/gradient/repeating-conic-gradient',
        '',
      ),
    },
    {
      code: stripIndent`
        #id { background-image: repeating-conic-gradient(in hsl longer hue, red, blue); }
      `,
      line: 1,
      column: 57,
      endLine: 1,
      endColumn: 67,
      message: messages.rejected(
        'types.gradient.repeating-conic-gradient.hue_interpolation_method',
        'Hue interpolation method for repeating-conic-gradient',
        'Chrome 42. See https://developer.mozilla.org/docs/Web/CSS/Reference/Values/gradient/repeating-conic-gradient',
        '',
      ),
    },
  ],
});
