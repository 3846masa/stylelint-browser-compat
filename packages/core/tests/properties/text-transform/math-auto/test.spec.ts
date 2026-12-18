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
          text-transform: math-auto;
        }
      `,
      column: 19,
      endColumn: 28,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.text-transform.math-auto',
        '"math-auto" value specified as text-transform',
        'Chrome 108',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-transform',
      ),
    },
  ],
});
