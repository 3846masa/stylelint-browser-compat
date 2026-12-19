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
          background-repeat: repeat;
        }
      `,
      line: 2,
      column: 22,
      endLine: 2,
      endColumn: 28,
      message: messages.rejected(
        'properties.background-repeat.repeat',
        '"repeat" value specified as background-repeat',
        'Opera 9, Opera Android 10',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-repeat',
      ),
    },
  ],
});
