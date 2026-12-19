import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'opera 12.1' }],
  reject: [
    {
      code: stripIndent`
        #id {
          font-weight: lighter(1px);
        }
      `,
      column: 16,
      endColumn: 28,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.font-weight.lighter',
        '"lighter()" function specified as font-weight',
        'Opera 12.1',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-weight',
      ),
    },
  ],
});
