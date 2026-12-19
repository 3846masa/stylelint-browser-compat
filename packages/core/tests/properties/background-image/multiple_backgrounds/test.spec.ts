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
          background-image: url('./image.png'), url('./image2.png');
        }
      `,
      line: 2,
      column: 21,
      endLine: 2,
      endColumn: 60,
      message: messages.rejected(
        'properties.background-image.multiple_backgrounds',
        'Multiple backgrounds',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-image',
      ),
    },
  ],
});
