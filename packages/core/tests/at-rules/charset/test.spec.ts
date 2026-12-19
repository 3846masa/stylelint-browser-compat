/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'safari 3.2',
    },
  ],
  reject: [
    {
      code: stripIndent`
        @charset 'UTF-8';
      `,
      line: 1,
      column: 1,
      endLine: 1,
      endColumn: 9,
      message: messages.rejected(
        'at-rules.charset',
        '"@charset" at rules',
        'Safari 3.2',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@charset',
      ),
    },
  ],
});
