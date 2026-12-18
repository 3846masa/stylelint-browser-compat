/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'firefox 100',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          -webkit-box-reflect: above;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 22,
      message: messages.rejected(
        'properties.-webkit-box-reflect',
        '"-webkit-box-reflect" property',
        'Firefox 100',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/-webkit-box-reflect',
      ),
    },
  ],
});
