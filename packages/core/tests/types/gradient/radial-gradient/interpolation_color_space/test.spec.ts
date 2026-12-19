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
        features: ['types', 'types.gradient', 'types.gradient.radial-gradient'],
      },
      browserslist: 'ie 11',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { background-image: radial-gradient(in oklab, red, blue); }
      `,
      line: 1,
      column: 41,
      endLine: 1,
      endColumn: 49,
      message: messages.rejected(
        'types.gradient.radial-gradient.interpolation_color_space',
        'Interpolation color space for radial-gradient',
        'IE 11. See https://developer.mozilla.org/docs/Web/CSS/Reference/Values/gradient/radial-gradient',
        '',
      ),
    },
  ],
});
