import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'ie 9' }],
  reject: [
    {
      code: stripIndent`
        #id {
          visibility: collapse;
        }
      `,
      column: 15,
      endColumn: 23,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.visibility.collapse',
        '"collapse" value specified as visibility',
        'IE 9',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/visibility',
      ),
    },
  ],
});
