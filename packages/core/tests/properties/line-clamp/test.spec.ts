/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'chrome 5',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          -webkit-line-clamp: 3;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 21,
      message: messages.rejected(
        'properties.line-clamp',
        '"line-clamp" property',
        'Chrome 5',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/line-clamp',
      ),
    },
  ],
});
