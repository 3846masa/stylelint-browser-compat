/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties', 'properties.overflow'] }, browserslist: 'ie 8' }],
  reject: [
    {
      code: stripIndent`
        #id {
          overflow: hidden auto;
        }
      `,
      line: 2,
      column: 13,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'properties.overflow.multiple_keywords',
        'multiple keywords for overflow',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow',
      ),
    },
  ],
});
