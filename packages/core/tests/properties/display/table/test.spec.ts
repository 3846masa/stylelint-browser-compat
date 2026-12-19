import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'ie 7' }],
  reject: [
    {
      code: stripIndent`
        #id {
          display: table;
        }
      `,
      column: 12,
      endColumn: 17,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.display.table',
        '"table" value specified as display',
        'IE 7',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/display',
      ),
    },
  ],
});
