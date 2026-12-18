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
          top: auto(1px);
        }
      `,
      column: 8,
      endColumn: 17,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.top.auto',
        '"auto()" function specified as top',
        'Opera 12.1',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/top',
      ),
    },
  ],
});
