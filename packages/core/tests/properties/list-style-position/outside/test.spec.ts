import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'opera 12.1' }],
  reject: [
    {
      code: stripIndent`
        #id {
          list-style-position: outside(1px);
        }
      `,
      column: 24,
      endColumn: 36,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.list-style-position.outside',
        '"outside()" function specified as list-style-position',
        'Opera 12.1',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/list-style-position',
      ),
    },
  ],
});
