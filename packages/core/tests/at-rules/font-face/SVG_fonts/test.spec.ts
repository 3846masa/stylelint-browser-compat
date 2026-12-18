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
        features: ['at-rules.font-face'],
      },
      browserslist: 'chrome 38',
    },
  ],
  reject: [
    {
      code: stripIndent`
        @font-face {
          src: url('./example.svg');
        }
      `,
      line: 2,
      column: 12,
      endLine: 2,
      endColumn: 27,
      message: messages.rejected(
        'at-rules.font-face.SVG_fonts',
        'SVG fonts',
        'Chrome 38',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@font-face',
      ),
    },
    {
      code: stripIndent`
        @font-face {
          src: url("./example.svg");
        }
      `,
      line: 2,
      column: 12,
      endLine: 2,
      endColumn: 27,
      message: messages.rejected(
        'at-rules.font-face.SVG_fonts',
        'SVG fonts',
        'Chrome 38',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@font-face',
      ),
    },
    {
      code: stripIndent`
        @font-face {
          src: url(./example.svg);
        }
      `,
      line: 2,
      column: 12,
      endLine: 2,
      endColumn: 25,
      message: messages.rejected(
        'at-rules.font-face.SVG_fonts',
        'SVG fonts',
        'Chrome 38',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@font-face',
      ),
    },
    {
      code: stripIndent`
        @font-face {
          src: url('./example.svg?query');
        }
      `,
      line: 2,
      column: 12,
      endLine: 2,
      endColumn: 33,
      message: messages.rejected(
        'at-rules.font-face.SVG_fonts',
        'SVG fonts',
        'Chrome 38',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@font-face',
      ),
    },
    {
      code: stripIndent`
        @font-face {
          src: url('./example.svg#hash');
        }
      `,
      line: 2,
      column: 12,
      endLine: 2,
      endColumn: 32,
      message: messages.rejected(
        'at-rules.font-face.SVG_fonts',
        'SVG fonts',
        'Chrome 38',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@font-face',
      ),
    },
  ],
});
