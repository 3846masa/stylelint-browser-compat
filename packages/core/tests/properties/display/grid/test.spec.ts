import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 56' }],
  reject: [
    {
      code: stripIndent`
        #id {
          display: grid;
        }
      `,
      column: 12,
      endColumn: 16,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.display.grid',
        '"grid" value specified as display',
        'Chrome 56',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/display',
      ),
    },
  ],
});
