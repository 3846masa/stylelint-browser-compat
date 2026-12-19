import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 45' }],
  reject: [
    {
      code: stripIndent`
        #id {
          width: min-content;
        }
      `,
      column: 10,
      endColumn: 21,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.width.min-content',
        '"min-content" value specified as width',
        'Chrome 45',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/min-content',
      ),
    },
  ],
});
