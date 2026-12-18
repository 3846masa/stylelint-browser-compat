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
        .class::-webkit-search-results-button {
        }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 38,
      message: messages.rejected(
        'selectors.-webkit-search-results-button',
        '"::-webkit-search-results-button" pseudo-element',
        'Edge 18',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::-webkit-search-results-button',
      ),
    },
  ],
});
