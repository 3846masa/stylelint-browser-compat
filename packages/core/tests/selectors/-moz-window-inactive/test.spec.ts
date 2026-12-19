/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'firefox 2',
    },
  ],
  reject: [
    {
      code: stripIndent`
        .class:-moz-window-inactive {
        }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 28,
      message: messages.rejected(
        'selectors.-moz-window-inactive',
        '":-moz-window-inactive" pseudo-class',
        'Firefox 2',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:-moz-window-inactive',
      ),
    },
  ],
});
