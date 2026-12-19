import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.baseline-shift'] }, browserslist: 'safari 3.2' }],
  reject: [
    {
      code: stripIndent`
        #id {
          baseline-shift: baseline(1px);
        }
      `,
      column: 19,
      endColumn: 32,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.baseline-shift.baseline',
        '"baseline()" function specified as baseline-shift',
        'Safari 3.2',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/baseline-shift',
      ),
    },
  ],
});
