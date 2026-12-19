/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'opera 12',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          box-ordinal-group: 1;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 20,
      message: messages.rejected(
        'properties.box-ordinal-group',
        '"box-ordinal-group" property',
        'Opera 12',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/box-ordinal-group',
      ),
    },
  ],
});
