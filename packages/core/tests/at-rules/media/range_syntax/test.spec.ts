/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'firefox 62',
    },
  ],
  reject: [
    {
      code: stripIndent`
        @media (30em <= width <= 50em) {
        }
      `,
      line: 1,
      column: 9,
      endLine: 1,
      endColumn: 30,
      message: messages.rejected(
        'at-rules.media.range_syntax',
        'Range syntax for media queries',
        'Firefox 62',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media',
      ),
    },
    {
      code: stripIndent`
        @media ( 30em <= width <= 50em ) {
        }
      `,
      line: 1,
      column: 10,
      endLine: 1,
      endColumn: 31,
      message: messages.rejected(
        'at-rules.media.range_syntax',
        'Range syntax for media queries',
        'Firefox 62',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media',
      ),
    },
  ],
});
