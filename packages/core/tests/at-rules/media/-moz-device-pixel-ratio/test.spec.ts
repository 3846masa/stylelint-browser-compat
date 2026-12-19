import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'firefox 3.6' }],
  reject: [
    {
      code: stripIndent`
        @media (-moz-device-pixel-ratio: 2) {
        }
      `,
      column: 9,
      endColumn: 32,
      endLine: 1,
      line: 1,
      message: messages.rejected(
        'at-rules.media.-moz-device-pixel-ratio',
        '"-moz-device-pixel-ratio" media feature',
        'Firefox 3.6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/-moz-device-pixel-ratio',
      ),
    },
  ],
});
