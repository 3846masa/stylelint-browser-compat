/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'android 4.4',
    },
  ],
  reject: [
    {
      code: stripIndent`
        a:hover {
        }
      `,
      line: 1,
      column: 2,
      endLine: 1,
      endColumn: 8,
      message: messages.rejected(
        'selectors.hover.a_elements',
        '":hover" pseudo-class with the anchor tag',
        'Android Webview 4.4',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:hover',
      ),
    },
  ],
});
