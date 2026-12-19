/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'firefox 96',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          width: 1ic;
        }
      `,
      line: 2,
      column: 11,
      endLine: 2,
      endColumn: 13,
      message: messages.rejected(
        'types.length.ic',
        '"ic" unit',
        'Firefox 96',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/length',
      ),
    },
  ],
});
