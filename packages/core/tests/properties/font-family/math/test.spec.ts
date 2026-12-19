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
          font-family: math;
        }
      `,
      column: 16,
      endColumn: 20,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.font-family.math',
        '"math" value specified as font-family',
        'Chrome 108',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-family',
      ),
    },
  ],
});
