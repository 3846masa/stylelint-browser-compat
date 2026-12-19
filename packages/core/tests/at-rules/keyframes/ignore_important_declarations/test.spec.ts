import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['at-rules.keyframes'],
      },
      browserslist: 'chrome 44',
    },
  ],
  reject: [
    {
      code: stripIndent`
        @keyframes fade {
          from {
            color: red !important;
          }
        }
      `,
      column: 16,
      endColumn: 26,
      endLine: 3,
      line: 3,
      message: messages.rejected(
        'at-rules.keyframes.ignore_important_declarations',
        '"!important" declaration in @keyframes is ignored',
        'Chrome 44',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@keyframes',
      ),
    },
  ],
});
