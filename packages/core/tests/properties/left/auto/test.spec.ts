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
          left: auto(1px);
        }
      `,
      column: 9,
      endColumn: 18,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.left.auto',
        '"auto()" function specified as left',
        'Opera 12.1',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/left',
      ),
    },
  ],
});
