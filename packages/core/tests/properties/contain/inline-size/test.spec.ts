import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 104' }],
  reject: [
    {
      code: stripIndent`
        #id {
          contain: inline-size;
        }
      `,
      column: 12,
      endColumn: 23,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.contain.inline-size',
        '"inline-size" value specified as contain',
        'Chrome 104',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/contain',
      ),
    },
  ],
});
