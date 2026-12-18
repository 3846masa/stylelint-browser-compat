import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 117' }],
  reject: [
    {
      code: stripIndent`
        #id {
          width: 1rcap;
        }
      `,
      column: 11,
      endColumn: 15,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'types.length.rcap',
        '"rcap" unit',
        'Chrome 117',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/length',
      ),
    },
  ],
});
