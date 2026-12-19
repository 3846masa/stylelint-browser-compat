import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'safari 3.2' }],
  reject: [
    {
      code: stripIndent`
        @media (-webkit-transform-2d) {
        }
      `,
      column: 9,
      endColumn: 29,
      endLine: 1,
      line: 1,
      message: messages.rejected(
        'at-rules.media.-webkit-transform-2d',
        '"-webkit-transform-2d" media feature',
        'Safari 3.2',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/-webkit-transform-2d',
      ),
    },
  ],
});
