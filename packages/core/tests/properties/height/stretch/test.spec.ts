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
          height: stretch;
        }
      `,
      column: 11,
      endColumn: 18,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.height.stretch',
        '"stretch" value specified as height',
        'Chrome 137',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/height',
      ),
    },
  ],
});
