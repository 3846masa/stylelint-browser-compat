/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'safari 15.5',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          -webkit-touch-callout: none;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'properties.-webkit-touch-callout',
        '"-webkit-touch-callout" property',
        'Safari 15.5',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/-webkit-touch-callout',
      ),
    },
  ],
});
