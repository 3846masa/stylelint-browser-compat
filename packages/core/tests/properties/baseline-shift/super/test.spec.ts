import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.baseline-shift'] }, browserslist: 'firefox 148' }],
  reject: [
    {
      code: stripIndent`
        #id {
          baseline-shift: super(1px);
        }
      `,
      column: 19,
      endColumn: 29,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.baseline-shift.super',
        '"super()" function specified as baseline-shift',
        'Firefox 148',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/baseline-shift',
      ),
    },
  ],
});
