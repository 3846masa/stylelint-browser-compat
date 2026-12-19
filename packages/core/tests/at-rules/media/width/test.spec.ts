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
        @media ( width: 800px ) {
        }
      `,
      line: 1,
      column: 10,
      endLine: 1,
      endColumn: 15,
      message: messages.rejected(
        'at-rules.media.width',
        '"width" media feature',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/width',
      ),
    },
    {
      code: stripIndent`
        @media (width: 800px) {
        }
      `,
      line: 1,
      column: 9,
      endLine: 1,
      endColumn: 14,
      message: messages.rejected(
        'at-rules.media.width',
        '"width" media feature',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/width',
      ),
    },
    {
      code: stripIndent`
        @media (min-width: 800px) {
        }
      `,
      line: 1,
      column: 9,
      endLine: 1,
      endColumn: 18,
      message: messages.rejected(
        'at-rules.media.width',
        '"min-width" media feature',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/width',
      ),
    },
    {
      code: stripIndent`
        @media (max-width: 800px) {
        }
      `,
      line: 1,
      column: 9,
      endLine: 1,
      endColumn: 18,
      message: messages.rejected(
        'at-rules.media.width',
        '"max-width" media feature',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/width',
      ),
    },
  ],
});
