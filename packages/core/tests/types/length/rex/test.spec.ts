import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 110' }],
  reject: [
    {
      code: stripIndent`
        #id {
          width: 1rex;
        }
      `,
      column: 11,
      endColumn: 14,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'types.length.rex',
        '"rex" unit',
        'Chrome 110',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/length',
      ),
    },
  ],
});
