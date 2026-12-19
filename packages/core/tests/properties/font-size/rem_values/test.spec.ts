/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties', 'properties.font-size'] }, browserslist: 'chrome 30' }],
  reject: [
    {
      code: stripIndent`
        #id {
          font-size: 1rem;
        }
      `,
      line: 2,
      column: 14,
      endLine: 2,
      endColumn: 18,
      message: messages.rejected(
        'properties.font-size.rem_values',
        'rem value for font-size',
        'Chrome 30',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-size',
      ),
    },
  ],
});
