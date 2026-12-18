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
          list-style-type: armenian;
        }
      `,
      column: 20,
      endColumn: 28,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.list-style-type.armenian',
        '"armenian" value specified as list-style-type',
        'IE 7',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/list-style-type',
      ),
    },
  ],
});
