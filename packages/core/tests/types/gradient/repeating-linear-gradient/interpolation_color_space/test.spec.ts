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
      browserslist: 'ie 11',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { background-image: repeating-linear-gradient(in oklab, red, blue); }
      `,
      line: 1,
      column: 51,
      endLine: 1,
      endColumn: 59,
      message: messages.rejected(
        'types.gradient.repeating-linear-gradient.interpolation_color_space',
        'Interpolation color space for repeating-linear-gradient',
        'IE 11. See https://developer.mozilla.org/docs/Web/CSS/Reference/Values/gradient/repeating-linear-gradient',
        '',
      ),
    },
  ],
});
