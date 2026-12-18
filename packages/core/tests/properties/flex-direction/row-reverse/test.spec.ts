import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'firefox 80' }],
  reject: [
    {
      code: stripIndent`
        #id {
          flex-direction: row-reverse;
        }
      `,
      column: 19,
      endColumn: 30,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.flex-direction.row-reverse',
        '"row-reverse" value specified as flex-direction',
        'Firefox 80',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-direction',
      ),
    },
  ],
});
