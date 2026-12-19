/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'chrome 81',
    },
  ],
  reject: [
    {
      code: stripIndent`
        @page {
          size: jis-b4;
        }
      `,
      line: 2,
      column: 9,
      endLine: 2,
      endColumn: 15,
      message: messages.rejected(
        'at-rules.page.size.jis-b4',
        '"JIS-B4" size',
        'Chrome 81',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@page/size',
      ),
    },
    {
      code: stripIndent`
        @page {
          size: jis-b4;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 7,
      message: messages.rejected('properties.size', '"size" property', 'Chrome 81', ''),
    },
  ],
});
