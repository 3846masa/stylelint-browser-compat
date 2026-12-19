import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 104' }],
  reject: [
    {
      code: stripIndent`
        :highlight {
        }
      `,
      column: 1,
      endColumn: 11,
      endLine: 1,
      line: 1,
      message: messages.rejected(
        'selectors.highlight',
        '":highlight" pseudo-class',
        'Chrome 104',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::highlight',
      ),
    },
  ],
});
