import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 31' }],
  reject: [
    {
      code: stripIndent`
        :-webkit-slider-thumb {
        }
      `,
      column: 1,
      endColumn: 22,
      endLine: 1,
      line: 1,
      message: messages.rejected(
        'selectors.-webkit-slider-thumb',
        '":-webkit-slider-thumb" pseudo-class',
        'Chrome 31',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::-webkit-slider-thumb',
      ),
    },
  ],
});
