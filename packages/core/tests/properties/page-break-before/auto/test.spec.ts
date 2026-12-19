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
          page-break-before: auto(1px);
        }
      `,
      column: 22,
      endColumn: 31,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.page-break-before.auto',
        '"auto()" function specified as page-break-before',
        'Opera 12.1',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/page-break-before',
      ),
    },
  ],
});
