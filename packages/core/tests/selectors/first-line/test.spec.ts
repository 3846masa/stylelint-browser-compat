/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        p::first-line {
        }
      `,
      line: 1,
      column: 2,
      endLine: 1,
      endColumn: 14,
      message: messages.rejected(
        'selectors.first-line',
        '"::first-line" pseudo-element',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::first-line',
      ),
    },
  ],
});
