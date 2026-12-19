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
        *|* {
        }
      `,
      line: 1,
      column: 1,
      endLine: 1,
      endColumn: 3,
      message: messages.rejected(
        'selectors.universal.namespaces',
        'Universal namespace selector',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/Universal_selectors',
      ),
    },
  ],
});
