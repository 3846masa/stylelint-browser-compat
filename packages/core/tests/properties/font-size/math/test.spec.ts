import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 108' }],
  reject: [
    {
      code: stripIndent`
        #id {
          font-size: math;
        }
      `,
      column: 14,
      endColumn: 18,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.font-size.math',
        '"math" value specified as font-size',
        'Chrome 108',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-size',
      ),
    },
  ],
});
