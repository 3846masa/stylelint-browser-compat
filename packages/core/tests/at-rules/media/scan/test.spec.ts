/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        @media (scan: interlace) {
        }
      `,
      line: 1,
      column: 9,
      endLine: 1,
      endColumn: 13,
      message: messages.rejected(
        'at-rules.media.scan',
        '"scan" media feature',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/scan',
      ),
    },
  ],
});
