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
          list-style-type: decimal-leading-zero;
        }
      `,
      column: 20,
      endColumn: 40,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.list-style-type.decimal-leading-zero',
        '"decimal-leading-zero" value specified as list-style-type',
        'IE 7',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/list-style-type',
      ),
    },
  ],
});
