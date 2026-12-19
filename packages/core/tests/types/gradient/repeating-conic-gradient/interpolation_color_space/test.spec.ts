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
      browserslist: 'ie 11',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { background-image: repeating-conic-gradient(in oklab, red, blue); }
      `,
      line: 1,
      column: 50,
      endLine: 1,
      endColumn: 58,
      message: messages.rejected(
        'types.gradient.repeating-conic-gradient.interpolation_color_space',
        'Interpolation color space for repeating-conic-gradient',
        'IE 11. See https://developer.mozilla.org/docs/Web/CSS/Reference/Values/gradient/repeating-conic-gradient',
        '',
      ),
    },
  ],
});
