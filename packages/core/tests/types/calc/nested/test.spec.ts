/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 50' }],
  reject: [
    {
      code: stripIndent`
        #id {
          width: calc(calc(10px + 100px) + 50px);
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 33,
      message: messages.rejected(
        'types.calc.nested',
        'Nested calc()',
        'Chrome 50',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/calc',
      ),
    },
  ],
});
