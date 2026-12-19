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
        @namespace url(http://www.w3.org/1999/xhtml);
      `,
      line: 1,
      column: 1,
      endLine: 1,
      endColumn: 11,
      message: messages.rejected(
        'at-rules.namespace',
        '"@namespace" at rules',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@namespace',
      ),
    },
  ],
});
