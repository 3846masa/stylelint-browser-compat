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
          max-width: stretch;
        }
      `,
      column: 14,
      endColumn: 21,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.max-width.stretch',
        '"stretch" value specified as max-width',
        'Chrome 137',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/max-width',
      ),
    },
  ],
});
