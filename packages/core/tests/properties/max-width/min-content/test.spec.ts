import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'edge 18' }],
  reject: [
    {
      code: stripIndent`
        #id {
          max-width: min-content;
        }
      `,
      column: 14,
      endColumn: 25,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.max-width.min-content',
        '"min-content" value specified as max-width',
        'Edge 18',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/max-width',
      ),
    },
  ],
});
