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
        :picker {
        }
      `,
      line: 1,
      column: 1,
      endLine: 1,
      endColumn: 8,
      message: messages.rejected(
        'selectors.picker',
        '":picker" pseudo-class',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::picker',
      ),
    },
  ],
});
