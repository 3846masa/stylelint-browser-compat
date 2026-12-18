import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'ie 5.5' }],
  reject: [
    {
      code: stripIndent`
        #id {
          cursor: url;
        }
      `,
      column: 11,
      endColumn: 14,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.cursor.url',
        '"url" value specified as cursor',
        'IE 5.5',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/cursor',
      ),
    },
  ],
});
