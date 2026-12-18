import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 55' }],
  reject: [
    {
      code: stripIndent`
        #id {
          border-image-repeat: space;
        }
      `,
      column: 24,
      endColumn: 29,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.border-image-repeat.space',
        '"space" value specified as border-image-repeat',
        'Chrome 55',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-image-repeat',
      ),
    },
  ],
});
