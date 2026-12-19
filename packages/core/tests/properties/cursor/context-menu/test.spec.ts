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
          cursor: context-menu;
        }
      `,
      column: 11,
      endColumn: 23,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.cursor.context-menu',
        '"context-menu" value specified as cursor',
        'IE 9',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/cursor',
      ),
    },
  ],
});
