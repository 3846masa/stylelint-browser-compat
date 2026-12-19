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
          text-align: start;
        }
      `,
      column: 15,
      endColumn: 20,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.text-align.start',
        '"start" value specified as text-align',
        'Edge 18',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-align',
      ),
    },
  ],
});
