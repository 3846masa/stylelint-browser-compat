import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 135' }],
  reject: [
    {
      code: stripIndent`
        #id {
          print-color-adjust: exact(1px);
        }
      `,
      column: 23,
      endColumn: 33,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.print-color-adjust.exact',
        '"exact()" function specified as print-color-adjust',
        'Chrome 135',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/print-color-adjust',
      ),
    },
  ],
});
