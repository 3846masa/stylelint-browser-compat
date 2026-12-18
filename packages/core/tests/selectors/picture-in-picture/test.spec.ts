import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 109' }],
  reject: [
    {
      code: stripIndent`
        :picture-in-picture {
        }
      `,
      column: 1,
      endColumn: 20,
      endLine: 1,
      line: 1,
      message: messages.rejected(
        'selectors.picture-in-picture',
        '":picture-in-picture" pseudo-class',
        'Chrome 109',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:picture-in-picture',
      ),
    },
  ],
});
