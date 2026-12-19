import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 76' }],
  reject: [
    {
      code: stripIndent`
        #id {
          transition-timing-function: jump;
        }
      `,
      column: 31,
      endColumn: 35,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.transition-timing-function.jump',
        '"jump" value specified as transition-timing-function',
        'Chrome 76',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition-timing-function',
      ),
    },
  ],
});
