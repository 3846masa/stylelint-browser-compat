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
        features: ['types.gradient', 'types.gradient.repeating-conic-gradient'],
      },
      browserslist: 'ie 11',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { background-image: repeating-conic-gradient(red); }
      `,
      line: 1,
      column: 25,
      endLine: 1,
      endColumn: 54,
      message: messages.rejected(
        'types.gradient.repeating-conic-gradient.single_color_stop',
        'Single color stop for repeating-conic-gradient',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/gradient/repeating-conic-gradient',
      ),
    },
  ],
});
