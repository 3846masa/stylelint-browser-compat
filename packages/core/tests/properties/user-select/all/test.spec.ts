import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 52' }],
  reject: [
    {
      code: stripIndent`
        #id {
          user-select: all(1px);
        }
      `,
      column: 16,
      endColumn: 24,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.user-select.all',
        '"all()" function specified as user-select',
        'Chrome 52',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/user-select',
      ),
    },
  ],
});
