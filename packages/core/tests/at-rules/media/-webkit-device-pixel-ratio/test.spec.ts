import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'firefox 62' }],
  reject: [
    {
      code: stripIndent`
        @media (-webkit-device-pixel-ratio: 2) {
        }
      `,
      column: 9,
      endColumn: 35,
      endLine: 1,
      line: 1,
      message: messages.rejected(
        'at-rules.media.-webkit-device-pixel-ratio',
        '"-webkit-device-pixel-ratio" media feature',
        'Firefox 62',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/-webkit-device-pixel-ratio',
      ),
    },
  ],
});
