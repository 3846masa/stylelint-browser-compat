import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 108' }],
  reject: [
    {
      code: stripIndent`
        #id {
          display: math;
        }
      `,
      column: 12,
      endColumn: 16,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.display.math',
        '"math" value specified as display',
        'Chrome 108',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/display',
      ),
    },
  ],
});
