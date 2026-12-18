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
          min-width: min-content;
        }
      `,
      column: 14,
      endColumn: 25,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.min-width.min-content',
        '"min-content" value specified as min-width',
        'Safari 10.1',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/min-width',
      ),
    },
  ],
});
