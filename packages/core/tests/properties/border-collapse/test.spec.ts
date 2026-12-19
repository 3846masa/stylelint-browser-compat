/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: '>= 0%, not android < 4.4',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          border-collapse: collapse;
        }
      `,
      line: 2,
      column: 20,
      endLine: 2,
      endColumn: 28,
      message: messages.rejected(
        'properties.border-collapse.collapse',
        '"collapse" value specified as border-collapse',
        'Opera 9, Opera Android 10, IE 5.5, Edge 12',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-collapse',
      ),
    },
  ],
});
