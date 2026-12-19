import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 122' }],
  reject: [
    {
      code: stripIndent`
        #id {
          width: light-dark(1px);
        }
      `,
      column: 10,
      endColumn: 25,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'types.color.light-dark',
        '"light-dark()" function',
        'Chrome 122',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark',
      ),
    },
  ],
});
