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
        features: ['properties.math-shift'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          math-shift: compact;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 22,
      message: messages.rejected(
        'properties.math-shift.compact',
        '"compact" value specified as math-shift',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/math-shift',
      ),
    },
  ],
});
