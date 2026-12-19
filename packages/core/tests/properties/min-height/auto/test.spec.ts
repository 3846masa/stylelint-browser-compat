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
          min-height: auto;
        }
      `,
      column: 15,
      endColumn: 19,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.min-height.auto',
        '"auto" value specified as min-height',
        'Chrome 20',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/min-height',
      ),
    },
  ],
});
