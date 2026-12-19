import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['at-rules.import'],
      },
      browserslist: 'chrome 90',
    },
  ],
  reject: [
    {
      code: stripIndent`
        @import url("x.css") supports(display: grid);
      `,
      column: 22,
      endColumn: 45,
      endLine: 1,
      line: 1,
      message: messages.rejected(
        'at-rules.import.supports',
        '"supports()" function of the @import',
        'Chrome 90',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@import',
      ),
    },
  ],
});
