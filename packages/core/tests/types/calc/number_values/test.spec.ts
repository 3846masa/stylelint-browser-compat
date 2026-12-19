/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 30' }],
  reject: [
    {
      code: stripIndent`
        #id {
          width: calc(16 / 9);
        }
      `,
      line: 2,
      column: 10,
      endLine: 2,
      endColumn: 22,
      message: messages.rejected(
        'types.calc.number_values',
        '<number> value with calc()',
        'Chrome 30',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/calc',
      ),
    },
  ],
});
