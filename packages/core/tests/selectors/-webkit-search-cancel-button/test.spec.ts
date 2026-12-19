/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'edge 18',
    },
  ],
  reject: [
    {
      code: stripIndent`
        .class::-webkit-search-cancel-button {
        }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 37,
      message: messages.rejected(
        'selectors.-webkit-search-cancel-button',
        '"::-webkit-search-cancel-button" pseudo-element',
        'Edge 18',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::-webkit-search-cancel-button',
      ),
    },
  ],
});
