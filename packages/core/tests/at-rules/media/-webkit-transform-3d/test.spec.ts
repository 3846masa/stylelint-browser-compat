import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'firefox 48' }],
  reject: [
    {
      code: stripIndent`
        @media (-webkit-transform-3d) {
        }
      `,
      column: 9,
      endColumn: 29,
      endLine: 1,
      line: 1,
      message: messages.rejected(
        'at-rules.media.-webkit-transform-3d',
        '"-webkit-transform-3d" media feature',
        'Firefox 48',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/-webkit-transform-3d',
      ),
    },
  ],
});
