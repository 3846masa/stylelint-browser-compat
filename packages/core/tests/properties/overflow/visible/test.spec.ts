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
          overflow: visible(1px);
        }
      `,
      column: 13,
      endColumn: 25,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.overflow.visible',
        '"visible()" function specified as overflow',
        'Opera 12.1',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow',
      ),
    },
  ],
});
