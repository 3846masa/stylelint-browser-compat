import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'firefox 26' }],
  reject: [
    {
      code: stripIndent`
        #id {
          cursor: grabbing;
        }
      `,
      column: 11,
      endColumn: 19,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.cursor.grabbing',
        '"grabbing" value specified as cursor',
        'Firefox 26',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/cursor',
      ),
    },
  ],
});
