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
          print-color-adjust: economy;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 21,
      message: messages.rejected(
        'properties.print-color-adjust',
        '"print-color-adjust" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/print-color-adjust',
      ),
    },
    {
      code: stripIndent`
        #id {
          print-color-adjust: economy;
        }
      `,
      line: 2,
      column: 23,
      endLine: 2,
      endColumn: 30,
      message: messages.rejected(
        'properties.print-color-adjust.economy',
        '"economy" value specified as print-color-adjust',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/print-color-adjust',
      ),
    },
  ],
});
