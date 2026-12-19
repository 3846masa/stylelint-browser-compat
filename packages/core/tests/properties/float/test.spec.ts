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
          float: left;
        }
      `,
      line: 2,
      column: 10,
      endLine: 2,
      endColumn: 14,
      message: messages.rejected(
        'properties.float.left',
        '"left" value specified as float',
        'Opera 9, Opera Android 10',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/float',
      ),
    },
  ],
});
