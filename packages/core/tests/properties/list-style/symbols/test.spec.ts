import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 154' }],
  reject: [
    {
      code: stripIndent`
        #id {
          list-style: symbols;
        }
      `,
      column: 15,
      endColumn: 22,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.list-style.symbols',
        '"symbols" value specified as list-style',
        'Chrome 154',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/symbols',
      ),
    },
  ],
});
