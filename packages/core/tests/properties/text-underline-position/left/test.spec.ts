import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 70' }],
  reject: [
    {
      code: stripIndent`
        #id {
          text-underline-position: left;
        }
      `,
      column: 28,
      endColumn: 32,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.text-underline-position.left',
        '"left" value specified as text-underline-position',
        'Chrome 70',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-underline-position',
      ),
    },
  ],
});
