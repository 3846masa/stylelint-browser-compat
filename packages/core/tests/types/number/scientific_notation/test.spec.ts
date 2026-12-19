/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'chrome 42',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          width: 2e1px;
        }
      `,
      line: 2,
      column: 10,
      endLine: 2,
      endColumn: 13,
      message: messages.rejected(
        'types.number.scientific_notation',
        'Scientific notation for number',
        'Chrome 42',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/number',
      ),
    },
    {
      code: stripIndent`
        #id {
          width: 2E1px;
        }
      `,
      line: 2,
      column: 10,
      endLine: 2,
      endColumn: 13,
      message: messages.rejected(
        'types.number.scientific_notation',
        'Scientific notation for number',
        'Chrome 42',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/number',
      ),
    },
  ],
});
