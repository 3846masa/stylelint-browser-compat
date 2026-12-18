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
          max-width: none(1px);
        }
      `,
      column: 14,
      endColumn: 23,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.max-width.none',
        '"none()" function specified as max-width',
        'Opera 12.1',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/max-width',
      ),
    },
  ],
});
