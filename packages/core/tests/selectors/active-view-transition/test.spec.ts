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
        :active-view-transition {
        }
      `,
      line: 1,
      column: 1,
      endLine: 1,
      endColumn: 24,
      message: messages.rejected(
        'selectors.active-view-transition',
        '":active-view-transition" pseudo-class',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:active-view-transition',
      ),
    },
  ],
});
