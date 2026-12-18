import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'ios_saf 27.2' }],
  reject: [
    {
      code: stripIndent`
        #id {
          cursor: vertical-text(1px);
        }
      `,
      column: 11,
      endColumn: 29,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.cursor.vertical-text',
        '"vertical-text()" function specified as cursor',
        'iOS Safari 27.2',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/cursor',
      ),
    },
  ],
});
