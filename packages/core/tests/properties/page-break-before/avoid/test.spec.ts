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
          page-break-before: avoid(1px);
        }
      `,
      column: 22,
      endColumn: 32,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.page-break-before.avoid',
        '"avoid()" function specified as page-break-before',
        'Firefox 162',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/page-break-before',
      ),
    },
  ],
});
