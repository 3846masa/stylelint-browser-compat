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
          margin-right: auto;
        }
      `,
      column: 17,
      endColumn: 21,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.margin-right.auto',
        '"auto" value specified as margin-right',
        'IE 5.5',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-right',
      ),
    },
  ],
});
