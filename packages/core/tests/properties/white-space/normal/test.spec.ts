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
          white-space: normal(1px);
        }
      `,
      column: 16,
      endColumn: 27,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.white-space.normal',
        '"normal()" function specified as white-space',
        'Opera 12.1',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/white-space',
      ),
    },
  ],
});
