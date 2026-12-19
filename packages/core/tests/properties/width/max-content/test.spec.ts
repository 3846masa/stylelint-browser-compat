import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'safari 10.1' }],
  reject: [
    {
      code: stripIndent`
        #id {
          width: max-content;
        }
      `,
      column: 10,
      endColumn: 21,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.width.max-content',
        '"max-content" value specified as width',
        'Safari 10.1',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/max-content',
      ),
    },
  ],
});
