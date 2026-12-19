import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'ie 9' }],
  reject: [
    {
      code: stripIndent`
        #id {
          cursor: nesw-resize;
        }
      `,
      column: 11,
      endColumn: 22,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.cursor.nesw-resize',
        '"nesw-resize" value specified as cursor',
        'IE 9',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/cursor',
      ),
    },
  ],
});
