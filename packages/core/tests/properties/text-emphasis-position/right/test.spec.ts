import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'safari 7.1' }],
  reject: [
    {
      code: stripIndent`
        #id {
          text-emphasis-position: right;
        }
      `,
      column: 27,
      endColumn: 32,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.text-emphasis-position.right',
        '"right" value specified as text-emphasis-position',
        'Safari 7.1',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-emphasis-position',
      ),
    },
  ],
});
