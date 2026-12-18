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
          box-sizing: content-box(1px);
        }
      `,
      column: 15,
      endColumn: 31,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.box-sizing.content-box',
        '"content-box()" function specified as box-sizing',
        'Opera 12.1',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/box-sizing',
      ),
    },
  ],
});
