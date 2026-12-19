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
          counter-reset: list-item;
        }
      `,
      column: 18,
      endColumn: 27,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.counter-reset.list-item',
        '"list-item" value specified as counter-reset',
        'Chrome 27',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/counter-reset',
      ),
    },
  ],
});
