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
        features: ['at-rules.font-feature-values'],
      },
      browserslist: 'firefox 33',
    },
  ],
  reject: [
    {
      code: stripIndent`
        @font-feature-values Font One {
          @historical-forms {
          }
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 20,
      message: messages.rejected(
        'at-rules.font-feature-values.historical-forms',
        '"@historical-forms" at rules of the @font-feature-values',
        'Firefox 33',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@font-feature-values',
      ),
    },
  ],
});
