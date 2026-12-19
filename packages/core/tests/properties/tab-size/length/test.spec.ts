import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 41' }],
  reject: [
    {
      code: stripIndent`
        #id {
          tab-size: length;
        }
      `,
      column: 13,
      endColumn: 19,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.tab-size.length',
        '"length" value specified as tab-size',
        'Chrome 41',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/length',
      ),
    },
  ],
});
