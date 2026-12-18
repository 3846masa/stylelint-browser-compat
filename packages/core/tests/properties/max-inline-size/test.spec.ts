/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 6',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          max-inline-size: 300px;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 18,
      message: messages.rejected(
        'properties.max-inline-size',
        '"max-inline-size" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/max-inline-size',
      ),
    },
  ],
});
