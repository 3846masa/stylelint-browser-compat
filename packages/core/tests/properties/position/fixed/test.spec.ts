import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'ie 6' }],
  reject: [
    {
      code: stripIndent`
        #id {
          position: fixed;
        }
      `,
      column: 13,
      endColumn: 18,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.position.fixed',
        '"fixed" value specified as position',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position',
      ),
    },
  ],
});
