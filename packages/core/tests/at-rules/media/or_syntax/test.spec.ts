import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 103' }],
  reject: [
    {
      code: stripIndent`
        @media (hover) or (pointer) {
        }
      `,
      column: 16,
      endColumn: 18,
      endLine: 1,
      line: 1,
      message: messages.rejected(
        'at-rules.media.or_syntax',
        '"or" syntax for media queries',
        'Chrome 103',
        'https://developer.mozilla.org/docs/Web/CSS/Guides/Media_queries/Using',
      ),
    },
  ],
});
