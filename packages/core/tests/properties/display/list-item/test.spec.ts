import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'ie 5.5' }],
  reject: [
    {
      code: stripIndent`
        #id {
          display: list-item;
        }
      `,
      column: 12,
      endColumn: 21,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.display.list-item',
        '"list-item" value specified as display',
        'IE 5.5',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/display-listitem',
      ),
    },
  ],
});
