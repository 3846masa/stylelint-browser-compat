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
          cursor: cell;
        }
      `,
      column: 11,
      endColumn: 15,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.cursor.cell',
        '"cell" value specified as cursor',
        'IE 9',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/cursor',
      ),
    },
  ],
});
