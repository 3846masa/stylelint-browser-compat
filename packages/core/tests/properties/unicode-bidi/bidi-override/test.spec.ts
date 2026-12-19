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
          unicode-bidi: bidi-override(1px);
        }
      `,
      column: 17,
      endColumn: 35,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.unicode-bidi.bidi-override',
        '"bidi-override()" function specified as unicode-bidi',
        'Opera 12.1',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/unicode-bidi',
      ),
    },
  ],
});
