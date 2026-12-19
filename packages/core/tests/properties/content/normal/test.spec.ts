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
          content: normal(1px);
        }
      `,
      column: 12,
      endColumn: 23,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.content.normal',
        '"normal()" function specified as content',
        'Opera 12.1',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/content',
      ),
    },
  ],
});
