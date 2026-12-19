/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'chrome 39',
    },
  ],
  reject: [
    {
      code: stripIndent`
        form:invalid {
        }
      `,
      line: 1,
      column: 5,
      endLine: 1,
      endColumn: 13,
      message: messages.rejected(
        'selectors.invalid.form',
        '":invalid" pseudo-class with the form tag',
        'Chrome 39',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:invalid',
      ),
    },
  ],
});
