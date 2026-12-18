/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['types.calc-keyword'],
      },
      browserslist: 'ie 11',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { width: calc(NaN * 1px); }
      `,
      line: 1,
      column: 19,
      endLine: 1,
      endColumn: 22,
      message: messages.rejected(
        'types.calc-keyword.NaN',
        '"NaN" keyword in calc()',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/calc-keyword',
      ),
    },
  ],
});
