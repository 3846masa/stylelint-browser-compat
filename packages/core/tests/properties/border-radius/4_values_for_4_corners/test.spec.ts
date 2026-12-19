/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties', 'properties.border-radius'] }, browserslist: 'ie 8' }],
  reject: [
    {
      code: stripIndent`
        #id {
          border-radius: 1px 2px 3px 4px;
        }
      `,
      line: 2,
      column: 18,
      endLine: 2,
      endColumn: 33,
      message: messages.rejected(
        'properties.border-radius.4_values_for_4_corners',
        '4 values for 4 corners of border-radius',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-radius',
      ),
    },
  ],
});
