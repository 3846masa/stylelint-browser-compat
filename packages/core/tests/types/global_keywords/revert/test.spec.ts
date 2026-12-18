/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'chrome 83',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          color: revert;
        }
      `,
      line: 2,
      column: 10,
      endLine: 2,
      endColumn: 16,
      message: messages.rejected(
        'types.global_keywords.revert',
        '"revert" value',
        'Chrome 83',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/revert',
      ),
    },
  ],
});
