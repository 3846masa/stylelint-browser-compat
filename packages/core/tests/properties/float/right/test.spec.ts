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
          float: right(1px);
        }
      `,
      column: 10,
      endColumn: 20,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.float.right',
        '"right()" function specified as float',
        'Opera 12.1',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/float',
      ),
    },
  ],
});
