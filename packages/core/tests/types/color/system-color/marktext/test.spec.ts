import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 101' }],
  reject: [
    {
      code: stripIndent`
        #id {
          color: MarkText;
        }
      `,
      column: 10,
      endColumn: 18,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'types.color.system-color.marktext',
        '"MarkText" system color',
        'Chrome 101',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/system-color',
      ),
    },
  ],
});
