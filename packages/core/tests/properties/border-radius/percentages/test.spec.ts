/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'chrome 7',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          border-radius: 50%;
        }
      `,
      line: 2,
      column: 18,
      endLine: 2,
      endColumn: 21,
      message: messages.rejected(
        'properties.border-radius.percentages',
        'Percentage value specified as border-radius',
        'Chrome 7',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-radius',
      ),
    },
  ],
});
