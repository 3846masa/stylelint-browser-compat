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
        features: ['types', 'types.gradient', 'types.gradient.conic-gradient'],
      },
      browserslist: 'chrome 42',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { background-image: conic-gradient(in hsl longer hue, red, blue); }
      `,
      line: 1,
      column: 40,
      endLine: 1,
      endColumn: 46,
      message: messages.rejected(
        'types.gradient.conic-gradient.interpolation_color_space',
        'Interpolation color space for conic-gradient',
        'Chrome 42. See https://developer.mozilla.org/docs/Web/CSS/Reference/Values/gradient/conic-gradient',
        '',
      ),
    },
    {
      code: stripIndent`
        #id { background-image: conic-gradient(in hsl longer hue, red, blue); }
      `,
      line: 1,
      column: 47,
      endLine: 1,
      endColumn: 57,
      message: messages.rejected(
        'types.gradient.conic-gradient.hue_interpolation_method',
        'Hue interpolation method for conic-gradient',
        'Chrome 42. See https://developer.mozilla.org/docs/Web/CSS/Reference/Values/gradient/conic-gradient',
        '',
      ),
    },
  ],
});
