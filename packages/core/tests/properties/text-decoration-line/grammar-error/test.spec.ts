import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 120' }],
  reject: [
    {
      code: stripIndent`
        #id {
          text-decoration-line: grammar-error;
        }
      `,
      column: 25,
      endColumn: 38,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.text-decoration-line.grammar-error',
        '"grammar-error" value specified as text-decoration-line',
        'Chrome 120',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration-line',
      ),
    },
  ],
});
