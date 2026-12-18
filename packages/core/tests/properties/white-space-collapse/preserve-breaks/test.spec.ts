import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.white-space-collapse'] }, browserslist: 'chrome 113' }],
  reject: [
    {
      code: stripIndent`
        #id {
          white-space-collapse: preserve-breaks(1px);
        }
      `,
      column: 25,
      endColumn: 45,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.white-space-collapse.preserve-breaks',
        '"preserve-breaks()" function specified as white-space-collapse',
        'Chrome 113',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/white-space-collapse',
      ),
    },
  ],
});
