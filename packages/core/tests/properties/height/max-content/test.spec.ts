import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 45' }],
  reject: [
    {
      code: stripIndent`
        #id {
          height: max-content;
        }
      `,
      column: 11,
      endColumn: 22,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.height.max-content',
        '"max-content" value specified as height',
        'Chrome 45',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/height',
      ),
    },
  ],
});
