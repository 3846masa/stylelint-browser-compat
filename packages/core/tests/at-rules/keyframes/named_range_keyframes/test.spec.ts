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
      browserslist: 'chrome 100',
    },
  ],
  reject: [
    {
      code: stripIndent`
        @keyframes fade {
          entry 0% {
            opacity: 0;
          }
        }
      `,
      column: 3,
      endColumn: 8,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'at-rules.keyframes.named_range_keyframes',
        'Named range keyframes',
        'Chrome 100',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@keyframes',
      ),
    },
  ],
});
