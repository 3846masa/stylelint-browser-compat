/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          background: url('./image.png'), red;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 38,
      message: messages.rejected(
        'properties.background.multiple_backgrounds',
        'Multiple backgrounds',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background',
      ),
    },
  ],
});
