/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 6',
    },
  ],
  reject: [
    {
      code: stripIndent`
        * {
        }
      `,
      line: 1,
      column: 1,
      endLine: 1,
      endColumn: 2,
      message: messages.rejected(
        'selectors.universal',
        'Universal selector',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/Universal_selectors',
      ),
    },
  ],
});
