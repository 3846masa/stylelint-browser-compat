import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 105' }],
  reject: [
    {
      code: stripIndent`
        #id {
          forced-color-adjust: preserve-parent-color;
        }
      `,
      column: 24,
      endColumn: 45,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.forced-color-adjust.preserve-parent-color',
        '"preserve-parent-color" value specified as forced-color-adjust',
        'Chrome 105',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/forced-color-adjust',
      ),
    },
  ],
});
