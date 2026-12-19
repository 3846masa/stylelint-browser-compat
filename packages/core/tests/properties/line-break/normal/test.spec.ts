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
          line-break: normal;
        }
      `,
      column: 15,
      endColumn: 21,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.line-break.normal',
        '"normal" value specified as line-break',
        'Edge 18',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/line-break',
      ),
    },
  ],
});
