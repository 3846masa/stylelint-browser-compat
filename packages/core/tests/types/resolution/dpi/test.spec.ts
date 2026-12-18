import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 28' }],
  reject: [
    {
      code: stripIndent`
        #id {
          width: 1dpi;
        }
      `,
      column: 11,
      endColumn: 14,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'types.resolution.dpi',
        '"dpi" unit',
        'Chrome 28',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/resolution',
      ),
    },
  ],
});
