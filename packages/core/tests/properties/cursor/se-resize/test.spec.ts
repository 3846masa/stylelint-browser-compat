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
          cursor: se-resize(1px);
        }
      `,
      column: 11,
      endColumn: 25,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.cursor.se-resize',
        '"se-resize()" function specified as cursor',
        'iOS Safari 27.2',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/cursor',
      ),
    },
  ],
});
