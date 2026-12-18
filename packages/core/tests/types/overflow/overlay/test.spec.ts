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
        features: ['types.overflow'],
      },
      browserslist: 'chrome 42',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { overflow: overlay; }
      `,
      line: 1,
      column: 17,
      endLine: 1,
      endColumn: 24,
      message: messages.rejected(
        'types.overflow.overlay',
        '"overlay" value for overflow',
        'Chrome 42',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/overflow_value',
      ),
    },
  ],
});
