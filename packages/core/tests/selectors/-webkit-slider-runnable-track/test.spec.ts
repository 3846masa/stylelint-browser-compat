import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 25' }],
  reject: [
    {
      code: stripIndent`
        :-webkit-slider-runnable-track {
        }
      `,
      column: 1,
      endColumn: 31,
      endLine: 1,
      line: 1,
      message: messages.rejected(
        'selectors.-webkit-slider-runnable-track',
        '":-webkit-slider-runnable-track" pseudo-class',
        'Chrome 25',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::-webkit-slider-runnable-track',
      ),
    },
  ],
});
