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
          min-height: fit-content;
        }
      `,
      column: 15,
      endColumn: 26,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.min-height.fit-content',
        '"fit-content" value specified as min-height',
        'Edge 18',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/min-height',
      ),
    },
  ],
});
