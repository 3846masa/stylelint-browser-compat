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
        features: ['types.gradient', 'types.gradient.repeating-linear-gradient'],
      },
      browserslist: 'ie 11',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { background-image: repeating-linear-gradient(red); }
      `,
      line: 1,
      column: 25,
      endLine: 1,
      endColumn: 55,
      message: messages.rejected(
        'types.gradient.repeating-linear-gradient.single_color_stop',
        'Single color stop for repeating-linear-gradient',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/gradient/repeating-linear-gradient',
      ),
    },
  ],
});
