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
          outline-style: groove(1px);
        }
      `,
      column: 18,
      endColumn: 29,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.outline-style.groove',
        '"groove()" function specified as outline-style',
        'Opera 12.1',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/outline-style',
      ),
    },
  ],
});
