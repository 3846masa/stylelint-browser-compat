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
        #id { width: calc(infinity * 1px); }
      `,
      line: 1,
      column: 19,
      endLine: 1,
      endColumn: 27,
      message: messages.rejected(
        'types.calc-keyword.infinity',
        '"infinity" keyword in calc()',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/calc-keyword',
      ),
    },
  ],
});
