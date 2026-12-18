import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'firefox 95' }],
  reject: [
    {
      code: stripIndent`
        #id {
          counter-reset: reversed;
        }
      `,
      column: 18,
      endColumn: 26,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.counter-reset.reversed',
        '"reversed" value specified as counter-reset',
        'Firefox 95',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/counter-reset',
      ),
    },
  ],
});
