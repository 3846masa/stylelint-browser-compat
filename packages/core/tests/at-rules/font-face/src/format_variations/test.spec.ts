/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['at-rules', 'at-rules.font-face', 'at-rules.font-face.src'],
      },
      browserslist: 'chrome 42',
    },
  ],
  reject: [
    {
      code: stripIndent`
        @font-face {
          src: url(font.woff2) format("woff2-variations");
        }
      `,
      line: 2,
      column: 24,
      endLine: 2,
      endColumn: 50,
      message: messages.rejected(
        'at-rules.font-face.src.format_keyword',
        'format() keyword in src',
        'Chrome 42',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@font-face/src',
      ),
    },
    {
      code: stripIndent`
        @font-face {
          src: url(font.woff2) format("woff2-variations");
        }
      `,
      line: 2,
      column: 31,
      endLine: 2,
      endColumn: 49,
      message: messages.rejected(
        'at-rules.font-face.src.format_variations',
        'format() variations keyword in src',
        'Chrome 42',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@font-face/src',
      ),
    },
  ],
});
