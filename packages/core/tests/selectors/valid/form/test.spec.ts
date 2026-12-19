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
        form:valid {
        }
      `,
      line: 1,
      column: 5,
      endLine: 1,
      endColumn: 11,
      message: messages.rejected(
        'selectors.valid.form',
        '":valid" pseudo-class with the form tag',
        'Chrome 39',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:valid',
      ),
    },
  ],
});
