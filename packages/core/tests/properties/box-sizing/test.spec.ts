/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 7',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          box-sizing: border-box;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 13,
      message: messages.rejected(
        'properties.box-sizing',
        '"box-sizing" property',
        'IE 7',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/box-sizing',
      ),
    },
  ],
});
