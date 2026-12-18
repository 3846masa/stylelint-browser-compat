import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 55' }],
  reject: [
    {
      code: stripIndent`
        #id {
          position: sticky;
        }
      `,
      column: 13,
      endColumn: 19,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.position.sticky',
        '"sticky" value specified as position',
        'Chrome 55',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position',
      ),
    },
  ],
});
