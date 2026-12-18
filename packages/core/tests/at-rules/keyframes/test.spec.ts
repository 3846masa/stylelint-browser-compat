/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 9',
    },
  ],
  reject: [
    {
      code: stripIndent`
        @keyframes slidein {
        }
      `,
      line: 1,
      column: 1,
      endLine: 1,
      endColumn: 11,
      message: messages.rejected(
        'at-rules.keyframes',
        '"@keyframes" at rules',
        'IE 9',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@keyframes',
      ),
    },
  ],
});
