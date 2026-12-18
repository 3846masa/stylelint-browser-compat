/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'chrome 90',
    },
  ],
  reject: [
    {
      code: stripIndent`
        @counter-style thumbs {
        }
      `,
      line: 1,
      column: 1,
      endLine: 1,
      endColumn: 15,
      message: messages.rejected(
        'at-rules.counter-style',
        '"@counter-style" at rules',
        'Chrome 90',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@counter-style',
      ),
    },
  ],
});
