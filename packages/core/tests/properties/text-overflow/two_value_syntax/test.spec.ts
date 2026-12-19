/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties', 'properties.text-overflow'] }, browserslist: 'ie 8' }],
  reject: [
    {
      code: stripIndent`
        #id {
          text-overflow: ellipsis clip;
        }
      `,
      line: 2,
      column: 18,
      endLine: 2,
      endColumn: 31,
      message: messages.rejected(
        'properties.text-overflow.two_value_syntax',
        'two-value syntax for text-overflow',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-overflow',
      ),
    },
  ],
});
