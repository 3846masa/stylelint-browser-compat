import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'ie 9' }],
  reject: [
    {
      code: stripIndent`
        #id {
          width: image(1px);
        }
      `,
      column: 10,
      endColumn: 20,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'types.image',
        '"image()" function',
        'IE 9',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/image',
      ),
    },
  ],
});
