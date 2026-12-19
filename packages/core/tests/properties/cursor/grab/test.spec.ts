import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'edge 13' }],
  reject: [
    {
      code: stripIndent`
        #id {
          cursor: grab;
        }
      `,
      column: 11,
      endColumn: 15,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.cursor.grab',
        '"grab" value specified as cursor',
        'Edge 13',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/cursor',
      ),
    },
  ],
});
