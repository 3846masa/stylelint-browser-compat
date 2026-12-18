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
          list-style-image: none;
        }
      `,
      line: 2,
      column: 21,
      endLine: 2,
      endColumn: 25,
      message: messages.rejected(
        'properties.list-style-image.none',
        '"none" value specified as list-style-image',
        'Opera 9, Opera Android 10',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/list-style-image',
      ),
    },
  ],
});
