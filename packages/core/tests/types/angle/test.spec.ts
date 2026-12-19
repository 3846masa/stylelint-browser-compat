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
        features: ['types'],
      },
      browserslist: 'opera 12.1',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { transform: rotate(45deg); }
      `,
      line: 1,
      column: 27,
      endLine: 1,
      endColumn: 30,
      message: messages.rejected(
        'types.angle.deg',
        '"deg" unit',
        'Opera 12.1. See https://developer.mozilla.org/docs/Web/CSS/Reference/Values/angle',
        '',
      ),
    },
  ],
});
