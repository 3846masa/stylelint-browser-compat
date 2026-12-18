import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'firefox 3' }],
  reject: [
    {
      code: stripIndent`
        #id {
          overflow: auto;
        }
      `,
      column: 13,
      endColumn: 17,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.overflow.auto',
        '"auto" value specified as overflow',
        'Firefox 3',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow',
      ),
    },
  ],
});
