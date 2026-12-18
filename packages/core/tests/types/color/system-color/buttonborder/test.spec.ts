import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 100' }],
  reject: [
    {
      code: stripIndent`
        #id {
          color: ButtonBorder;
        }
      `,
      column: 10,
      endColumn: 22,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'types.color.system-color.buttonborder',
        '"ButtonBorder" system color',
        'Chrome 100',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/system-color',
      ),
    },
  ],
});
