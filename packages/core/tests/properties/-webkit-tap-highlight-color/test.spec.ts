/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'chrome 15',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          -webkit-tap-highlight-color: red;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 30,
      message: messages.rejected(
        'properties.-webkit-tap-highlight-color',
        '"-webkit-tap-highlight-color" property',
        'Chrome 15',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/-webkit-tap-highlight-color',
      ),
    },
  ],
});
