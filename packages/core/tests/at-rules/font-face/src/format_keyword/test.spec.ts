import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 107' }],
  reject: [
    {
      code: stripIndent`
        @font-face {
          src: url("x.woff2") format("woff2");
        }
      `,
      column: 23,
      endColumn: 38,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'at-rules.font-face.src.format_keyword',
        'format() keyword in src',
        'Chrome 107',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@font-face/src',
      ),
    },
  ],
});
