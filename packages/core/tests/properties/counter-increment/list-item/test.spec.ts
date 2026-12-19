import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 27' }],
  reject: [
    {
      code: stripIndent`
        #id {
          counter-increment: list-item;
        }
      `,
      column: 22,
      endColumn: 31,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.counter-increment.list-item',
        '"list-item" value specified as counter-increment',
        'Chrome 27',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/counter-increment',
      ),
    },
  ],
});
