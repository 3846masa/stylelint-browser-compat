import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'opera 12.1' }],
  reject: [
    {
      code: stripIndent`
        #id {
          position: absolute(1px);
        }
      `,
      column: 13,
      endColumn: 26,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.position.absolute',
        '"absolute()" function specified as position',
        'Opera 12.1',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position',
      ),
    },
  ],
});
