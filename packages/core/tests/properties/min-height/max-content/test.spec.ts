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
          min-height: max-content;
        }
      `,
      column: 15,
      endColumn: 26,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.min-height.max-content',
        '"max-content" value specified as min-height',
        'Chrome 45',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/min-height',
      ),
    },
  ],
});
