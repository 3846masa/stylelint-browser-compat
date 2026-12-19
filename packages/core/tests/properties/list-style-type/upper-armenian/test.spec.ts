import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 12' }],
  reject: [
    {
      code: stripIndent`
        #id {
          list-style-type: upper-armenian;
        }
      `,
      column: 20,
      endColumn: 34,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.list-style-type.upper-armenian',
        '"upper-armenian" value specified as list-style-type',
        'Chrome 12',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/list-style-type',
      ),
    },
  ],
});
