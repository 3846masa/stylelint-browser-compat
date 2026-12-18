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
          page-break-before: right(1px);
        }
      `,
      column: 22,
      endColumn: 32,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.page-break-before.right',
        '"right()" function specified as page-break-before',
        'Opera 12.1',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/page-break-before',
      ),
    },
  ],
});
