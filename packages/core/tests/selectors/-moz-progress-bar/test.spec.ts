import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'firefox 5' }],
  reject: [
    {
      code: stripIndent`
        :-moz-progress-bar {
        }
      `,
      column: 1,
      endColumn: 19,
      endLine: 1,
      line: 1,
      message: messages.rejected(
        'selectors.-moz-progress-bar',
        '":-moz-progress-bar" pseudo-class',
        'Firefox 5',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::-moz-progress-bar',
      ),
    },
  ],
});
