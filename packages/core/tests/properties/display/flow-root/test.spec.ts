import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 57' }],
  reject: [
    {
      code: stripIndent`
        #id {
          display: flow-root;
        }
      `,
      column: 12,
      endColumn: 21,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.display.flow-root',
        '"flow-root" value specified as display',
        'Chrome 57',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/display',
      ),
    },
  ],
});
