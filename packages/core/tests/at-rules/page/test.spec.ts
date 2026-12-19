/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 7',
    },
  ],
  reject: [
    {
      code: stripIndent`
        @page {
        }
      `,
      line: 1,
      column: 1,
      endLine: 1,
      endColumn: 6,
      message: messages.rejected(
        'at-rules.page',
        '"@page" at rules',
        'IE 7',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@page',
      ),
    },
  ],
});
