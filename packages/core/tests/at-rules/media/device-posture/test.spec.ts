import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 131' }],
  reject: [
    {
      code: stripIndent`
        @media (device-posture: folded) {
        }
      `,
      column: 9,
      endColumn: 23,
      endLine: 1,
      line: 1,
      message: messages.rejected(
        'at-rules.media.device-posture',
        '"device-posture" media feature',
        'Chrome 131',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/device-posture',
      ),
    },
  ],
});
