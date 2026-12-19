/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 7',
    },
  ],
  reject: [
    {
      code: stripIndent`
        a::after {
        }
      `,
      line: 1,
      column: 2,
      endLine: 1,
      endColumn: 9,
      message: messages.rejected(
        'selectors.after',
        '"::after" pseudo-element',
        'IE 7',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::after',
      ),
    },
    {
      code: stripIndent`
        a:after {
        }
      `,
      line: 1,
      column: 2,
      endLine: 1,
      endColumn: 8,
      message: messages.rejected(
        'selectors.after',
        '":after" pseudo-element',
        'IE 7',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::after',
      ),
    },
  ],
});
