import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 148' }],
  reject: [
    {
      code: stripIndent`
        #id {
          color: AccentColorText;
        }
      `,
      column: 10,
      endColumn: 25,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'types.color.system-color.accentcolortext',
        '"AccentColorText" system color',
        'Chrome 148',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/system-color',
      ),
    },
  ],
});
