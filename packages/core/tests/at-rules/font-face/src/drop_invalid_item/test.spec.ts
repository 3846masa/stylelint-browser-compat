/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    { allow: { features: ['at-rules', 'at-rules.font-face', 'at-rules.font-face.src'] }, browserslist: 'chrome 42' },
  ],
  reject: [
    {
      code: stripIndent`
        @font-face {
          src: url(font.woff2), 12px;
        }
      `,
      line: 2,
      column: 25,
      endLine: 2,
      endColumn: 29,
      message: messages.rejected(
        'at-rules.font-face.src.drop_invalid_item',
        'Invalid item in src is dropped',
        'Chrome 42',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@font-face/src',
      ),
    },
  ],
});
