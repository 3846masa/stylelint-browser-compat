/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['properties.-moz-user-input'],
      },
      browserslist: 'chrome 100',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          -moz-user-input: auto;
        }
      `,
      line: 2,
      column: 20,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'properties.-moz-user-input.auto',
        '"auto" value specified as -moz-user-input',
        'Chrome 100',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/-moz-user-input',
      ),
    },
  ],
});
