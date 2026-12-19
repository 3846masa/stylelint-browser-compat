import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 81' }],
  reject: [
    {
      code: stripIndent`
        #id {
          line-break: anywhere;
        }
      `,
      column: 15,
      endColumn: 23,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.line-break.anywhere',
        '"anywhere" value specified as line-break',
        'Chrome 81',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/line-break',
      ),
    },
  ],
});
