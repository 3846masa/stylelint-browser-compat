/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'firefox 26',
    },
  ],
  reject: [
    {
      code: stripIndent`
        input[type=color]::-moz-color-swatch {
        }
      `,
      line: 1,
      column: 18,
      endLine: 1,
      endColumn: 37,
      message: messages.rejected(
        'selectors.-moz-color-swatch',
        '"::-moz-color-swatch" pseudo-element',
        'Firefox 26',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::-moz-color-swatch',
      ),
    },
  ],
});
