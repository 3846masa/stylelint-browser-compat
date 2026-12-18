/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 6',
    },
  ],
  reject: [
    {
      code: stripIndent`
        div > span {
        }
      `,
      line: 1,
      column: 5,
      endLine: 1,
      endColumn: 6,
      message: messages.rejected(
        'selectors.child',
        'Child combinator',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/Child_combinator',
      ),
    },
  ],
});
