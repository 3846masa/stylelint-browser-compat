import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 122' }],
  reject: [
    {
      code: stripIndent`
        @media (display-mode: picture-in-picture) {
        }
      `,
      column: 23,
      endColumn: 41,
      endLine: 1,
      line: 1,
      message: messages.rejected(
        'at-rules.media.display-mode.picture-in-picture',
        '"picture-in-picture" value of the "display-mode" media feature',
        'Chrome 122',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/display-mode',
      ),
    },
  ],
});
