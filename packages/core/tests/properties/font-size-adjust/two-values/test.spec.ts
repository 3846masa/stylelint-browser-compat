import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'firefox 91' }],
  reject: [
    {
      code: stripIndent`
        #id {
          font-size-adjust: two-values;
        }
      `,
      column: 21,
      endColumn: 31,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.font-size-adjust.two-values',
        '"two-values" value specified as font-size-adjust',
        'Firefox 91',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-size-adjust',
      ),
    },
  ],
});
