/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: '>= 0%, not android < 4.4' }],
  reject: [
    {
      code: stripIndent`
        #id {
          border-bottom-width: medium;
        }
      `,
      line: 2,
      column: 24,
      endLine: 2,
      endColumn: 30,
      message: messages.rejected(
        'types.line-width',
        '"medium" value',
        'Opera Android 10',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/line-width',
      ),
    },
    {
      code: stripIndent`
        #id {
          border-bottom-width: medium;
        }
      `,
      line: 2,
      column: 24,
      endLine: 2,
      endColumn: 30,
      message: messages.rejected(
        'properties.border-bottom-width.medium',
        '"medium" value specified as border-bottom-width',
        'Opera 9, Opera Android 10, IE 5.5',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-bottom-width',
      ),
    },
  ],
});
