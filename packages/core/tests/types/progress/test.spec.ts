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
        #id { width: progress(10px, 0px, 100px); }
      `,
      line: 1,
      column: 14,
      endLine: 1,
      endColumn: 40,
      message: messages.rejected(
        'types.progress',
        '"progress()" function',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/progress',
      ),
    },
  ],
});
