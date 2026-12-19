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
          white-space: normal;
        }
      `,
      line: 2,
      column: 16,
      endLine: 2,
      endColumn: 22,
      message: messages.rejected(
        'properties.white-space.normal',
        '"normal" value specified as white-space',
        'Opera 9, Opera Android 10',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/white-space',
      ),
    },
  ],
});
