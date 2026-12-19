import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'firefox 2' }],
  reject: [
    {
      code: stripIndent`
        #id {
          display: inline-table;
        }
      `,
      column: 12,
      endColumn: 24,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.display.inline-table',
        '"inline-table" value specified as display',
        'Firefox 2',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/display',
      ),
    },
  ],
});
