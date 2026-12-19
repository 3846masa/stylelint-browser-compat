import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 65' }],
  reject: [
    {
      code: stripIndent`
        @media (width: calc(100px + 2px)) {
        }
      `,
      column: 16,
      endColumn: 33,
      endLine: 1,
      line: 1,
      message: messages.rejected(
        'at-rules.media.calc',
        'calc() expressions in media queries',
        'Chrome 65',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/calc',
      ),
    },
  ],
});
