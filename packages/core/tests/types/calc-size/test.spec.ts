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
        #id { width: calc-size(auto, size + 10px); }
      `,
      line: 1,
      column: 14,
      endLine: 1,
      endColumn: 42,
      message: messages.rejected(
        'types.calc-size',
        '"calc-size()" function',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/calc-size',
      ),
    },
  ],
});
