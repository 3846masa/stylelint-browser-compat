import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 117' }],
  reject: [
    {
      code: stripIndent`
        @media (prefers-reduced-transparency: reduce) {
        }
      `,
      column: 9,
      endColumn: 37,
      endLine: 1,
      line: 1,
      message: messages.rejected(
        'at-rules.media.prefers-reduced-transparency',
        '"prefers-reduced-transparency" media feature',
        'Chrome 117',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-transparency',
      ),
    },
  ],
});
