import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'firefox 93' }],
  reject: [
    {
      code: stripIndent`
        #id {
          min-block-size: fit-content;
        }
      `,
      column: 19,
      endColumn: 30,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.min-block-size.fit-content',
        '"fit-content" value specified as min-block-size',
        'Firefox 93',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/min-block-size',
      ),
    },
  ],
});
