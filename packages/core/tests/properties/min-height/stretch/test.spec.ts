import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 137' }],
  reject: [
    {
      code: stripIndent`
        #id {
          min-height: stretch;
        }
      `,
      column: 15,
      endColumn: 22,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.min-height.stretch',
        '"stretch" value specified as min-height',
        'Chrome 137',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/min-height',
      ),
    },
  ],
});
