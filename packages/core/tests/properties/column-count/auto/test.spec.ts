import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'ie 11' }],
  reject: [
    {
      code: stripIndent`
        #id {
          column-count: auto(1px);
        }
      `,
      column: 17,
      endColumn: 26,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.column-count.auto',
        '"auto()" function specified as column-count',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-count',
      ),
    },
  ],
});
