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
          list-style-image: none(1px);
        }
      `,
      column: 21,
      endColumn: 30,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.list-style-image.none',
        '"none()" function specified as list-style-image',
        'Opera 12.1',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/list-style-image',
      ),
    },
  ],
});
