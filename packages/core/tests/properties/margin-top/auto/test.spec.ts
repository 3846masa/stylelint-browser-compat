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
          margin-top: auto;
        }
      `,
      column: 15,
      endColumn: 19,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.margin-top.auto',
        '"auto" value specified as margin-top',
        'IE 5.5',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-top',
      ),
    },
  ],
});
