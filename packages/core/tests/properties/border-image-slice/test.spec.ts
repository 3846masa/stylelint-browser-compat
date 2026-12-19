/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'chrome 14',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          border-image-slice: 30;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 21,
      message: messages.rejected(
        'properties.border-image-slice',
        '"border-image-slice" property',
        'Chrome 14',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-image-slice',
      ),
    },
  ],
});
