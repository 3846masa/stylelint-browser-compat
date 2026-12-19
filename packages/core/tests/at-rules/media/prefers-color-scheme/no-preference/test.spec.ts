import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['at-rules.media.prefers-color-scheme'] }, browserslist: 'chrome 75' }],
  reject: [
    {
      code: stripIndent`
        @media (prefers-color-scheme: no-preference) {
        }
      `,
      column: 31,
      endColumn: 44,
      endLine: 1,
      line: 1,
      message: messages.rejected(
        'at-rules.media.prefers-color-scheme.no-preference',
        '"no-preference" value of the "prefers-color-scheme" media feature',
        'Chrome 75',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/prefers-color-scheme',
      ),
    },
  ],
});
