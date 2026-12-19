/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        ::-moz-meter-bar {
        }
      `,
      line: 1,
      column: 1,
      endLine: 1,
      endColumn: 17,
      message: messages.rejected(
        'selectors.-moz-meter-bar',
        '"::-moz-meter-bar" pseudo-element',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::-moz-meter-bar',
      ),
    },
  ],
});
