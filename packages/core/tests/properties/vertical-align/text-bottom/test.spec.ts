import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'opera 12.1' }],
  reject: [
    {
      code: stripIndent`
        #id {
          vertical-align: text-bottom(1px);
        }
      `,
      column: 19,
      endColumn: 35,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.vertical-align.text-bottom',
        '"text-bottom()" function specified as vertical-align',
        'Opera 12.1',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/vertical-align',
      ),
    },
  ],
});
