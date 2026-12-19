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
        features: ['types.gradient', 'types.gradient.radial-gradient'],
      },
      browserslist: 'ie 11',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { background-image: radial-gradient(red); }
      `,
      line: 1,
      column: 25,
      endLine: 1,
      endColumn: 45,
      message: messages.rejected(
        'types.gradient.radial-gradient.single_color_stop',
        'Single color stop for radial-gradient',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/gradient/radial-gradient',
      ),
    },
  ],
});
