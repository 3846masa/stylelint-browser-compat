import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'firefox 19' }],
  reject: [
    {
      code: stripIndent`
        #id {
          display: inline-flex;
        }
      `,
      column: 12,
      endColumn: 23,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.display.inline-flex',
        '"inline-flex" value specified as display',
        'Firefox 19',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/display',
      ),
    },
  ],
});
