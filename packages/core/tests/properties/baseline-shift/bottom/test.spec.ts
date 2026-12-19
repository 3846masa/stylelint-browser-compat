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
        features: ['properties.baseline-shift'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          baseline-shift: bottom;
        }
      `,
      line: 2,
      column: 19,
      endLine: 2,
      endColumn: 25,
      message: messages.rejected(
        'properties.baseline-shift.bottom',
        '"bottom" value specified as baseline-shift',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/baseline-shift',
      ),
    },
  ],
});
