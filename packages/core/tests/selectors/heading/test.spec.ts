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
        :heading {
        }
      `,
      line: 1,
      column: 1,
      endLine: 1,
      endColumn: 9,
      message: messages.rejected(
        'selectors.heading',
        '":heading" pseudo-class',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:heading',
      ),
    },
  ],
});
