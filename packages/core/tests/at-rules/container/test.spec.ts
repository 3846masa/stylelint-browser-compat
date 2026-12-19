import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'chrome 100',
    },
  ],
  reject: [
    {
      code: stripIndent`
        @container (min-width: 100px) {
          a {
            color: red;
          }
        }
      `,
      column: 1,
      endColumn: 11,
      endLine: 1,
      line: 1,
      message: messages.rejected(
        'at-rules.container',
        '"@container" at rules',
        'Chrome 100',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@container',
      ),
    },
  ],
});
