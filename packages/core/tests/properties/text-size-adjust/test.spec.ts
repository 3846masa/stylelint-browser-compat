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
          text-size-adjust: none;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 19,
      message: messages.rejected(
        'properties.text-size-adjust',
        '"text-size-adjust" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-size-adjust',
      ),
    },
    {
      code: stripIndent`
        #id {
          text-size-adjust: none;
        }
      `,
      line: 2,
      column: 21,
      endLine: 2,
      endColumn: 25,
      message: messages.rejected(
        'properties.text-size-adjust.none',
        '"none" value specified as text-size-adjust',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-size-adjust',
      ),
    },
  ],
});
