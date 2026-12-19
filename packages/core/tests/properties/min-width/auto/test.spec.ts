import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 20' }],
  reject: [
    {
      code: stripIndent`
        #id {
          min-width: auto;
        }
      `,
      column: 14,
      endColumn: 18,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.min-width.auto',
        '"auto" value specified as min-width',
        'Chrome 20',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/min-width',
      ),
    },
  ],
});
