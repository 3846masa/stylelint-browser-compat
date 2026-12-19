import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'firefox 162' }],
  reject: [
    {
      code: stripIndent`
        #id {
          page-break-after: avoid(1px);
        }
      `,
      column: 21,
      endColumn: 31,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.page-break-after.avoid',
        '"avoid()" function specified as page-break-after',
        'Firefox 162',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/page-break-after',
      ),
    },
  ],
});
