import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 25' }],
  reject: [
    {
      code: stripIndent`
        #id {
          content: gradient;
        }
      `,
      column: 12,
      endColumn: 20,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.content.gradient',
        '"gradient" value specified as content',
        'Chrome 25',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/gradient',
      ),
    },
  ],
});
