import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 86' }],
  reject: [
    {
      code: stripIndent`
        #id {
          quotes: auto;
        }
      `,
      column: 11,
      endColumn: 15,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.quotes.auto',
        '"auto" value specified as quotes',
        'Chrome 86',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/quotes',
      ),
    },
  ],
});
