/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['at-rules', 'at-rules.font-face'] }, browserslist: 'chrome 42' }],
  reject: [
    {
      code: stripIndent`
        @font-face {
          src: url(font.woff2) tech(color-SBIX);
        }
      `,
      line: 2,
      column: 24,
      endLine: 2,
      endColumn: 40,
      message: messages.rejected(
        'at-rules.font-face.src.tech_keyword',
        'tech() keyword in src',
        'Chrome 42',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@font-face/src',
      ),
    },
    {
      code: stripIndent`
        @font-face {
          src: url(font.woff2) tech(color-SBIX);
        }
      `,
      line: 2,
      column: 29,
      endLine: 2,
      endColumn: 39,
      message: messages.rejected(
        'at-rules.font-face.OpenType_SBIX',
        'OpenType SBIX rendering',
        'Chrome 42',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@font-face',
      ),
    },
  ],
});
