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
          break-inside: avoid;
        }
      `,
      column: 17,
      endColumn: 22,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.break-inside.avoid',
        '"avoid" value specified as break-inside',
        'Edge 18',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/break-inside',
      ),
    },
  ],
});
