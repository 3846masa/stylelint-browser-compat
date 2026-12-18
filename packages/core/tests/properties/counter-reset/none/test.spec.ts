import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'opera 12.1' }],
  reject: [
    {
      code: stripIndent`
        #id {
          counter-reset: none(1px);
        }
      `,
      column: 18,
      endColumn: 27,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.counter-reset.none',
        '"none()" function specified as counter-reset',
        'Opera 12.1',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/counter-reset',
      ),
    },
  ],
});
