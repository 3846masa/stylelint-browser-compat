/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['at-rules', 'at-rules.media'] }, browserslist: 'ie 11' }],
  reject: [
    {
      code: stripIndent`
        @media screen {
          @media (min-width: 1px) {
          }
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 9,
      message: messages.rejected(
        'at-rules.media.nested-queries',
        'Nested media queries',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media',
      ),
    },
  ],
});
