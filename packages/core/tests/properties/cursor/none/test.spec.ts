import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 4' }],
  reject: [
    {
      code: stripIndent`
        #id {
          cursor: none;
        }
      `,
      column: 11,
      endColumn: 15,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.cursor.none',
        '"none" value specified as cursor',
        'Chrome 4',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/cursor',
      ),
    },
  ],
});
