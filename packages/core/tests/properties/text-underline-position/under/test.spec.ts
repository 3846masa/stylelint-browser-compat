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
          text-underline-position: under;
        }
      `,
      column: 28,
      endColumn: 33,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.text-underline-position.under',
        '"under" value specified as text-underline-position',
        'Edge 18',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-underline-position',
      ),
    },
  ],
});
