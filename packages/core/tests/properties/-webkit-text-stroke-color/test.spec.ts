/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'firefox 48',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          -webkit-text-stroke-color: red;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 28,
      message: messages.rejected(
        'properties.-webkit-text-stroke-color',
        '"-webkit-text-stroke-color" property',
        'Firefox 48',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/-webkit-text-stroke-color',
      ),
    },
  ],
});
