/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'op_mob 12',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          position: static;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 11,
      message: messages.rejected(
        'properties.position',
        '"position" property',
        'Opera Android 12',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position',
      ),
    },
    {
      code: stripIndent`
        #id {
          position: static;
        }
      `,
      line: 2,
      column: 13,
      endLine: 2,
      endColumn: 19,
      message: messages.rejected(
        'properties.position.static',
        '"static" value specified as position',
        'Opera Android 12',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position',
      ),
    },
  ],
});
