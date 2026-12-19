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
          border-style: hidden(1px);
        }
      `,
      column: 17,
      endColumn: 28,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.border-style.hidden',
        '"hidden()" function specified as border-style',
        'Opera 12.1',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-style',
      ),
    },
  ],
});
