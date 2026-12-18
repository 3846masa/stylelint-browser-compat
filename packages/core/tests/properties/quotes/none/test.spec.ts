import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.quotes'] }, browserslist: 'chrome 10' }],
  reject: [
    {
      code: stripIndent`
        #id {
          quotes: none(1px);
        }
      `,
      column: 11,
      endColumn: 20,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.quotes.none',
        '"none()" function specified as quotes',
        'Chrome 10',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/quotes',
      ),
    },
  ],
});
