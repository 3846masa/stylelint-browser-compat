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
          grid-template-rows: auto;
        }
      `,
      column: 23,
      endColumn: 27,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.grid-template-rows.auto',
        '"auto" value specified as grid-template-rows',
        'Edge 18',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-template-rows',
      ),
    },
  ],
});
