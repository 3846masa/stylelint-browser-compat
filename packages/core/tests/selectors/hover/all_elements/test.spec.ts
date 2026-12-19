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
        div:hover {
        }
      `,
      line: 1,
      column: 4,
      endLine: 1,
      endColumn: 10,
      message: messages.rejected(
        'selectors.hover.all_elements',
        '":hover" pseudo-class with any tag',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:hover',
      ),
    },
  ],
});
