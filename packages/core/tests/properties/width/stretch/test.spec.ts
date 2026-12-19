import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 137' }],
  reject: [
    {
      code: stripIndent`
        #id {
          width: stretch;
        }
      `,
      column: 10,
      endColumn: 17,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.width.stretch',
        '"stretch" value specified as width',
        'Chrome 137',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/width',
      ),
    },
  ],
});
