import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 51' }],
  reject: [
    {
      code: stripIndent`
        #id {
          font-variant: none;
        }
      `,
      column: 17,
      endColumn: 21,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.font-variant.none',
        '"none" value specified as font-variant',
        'Chrome 51',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variant',
      ),
    },
  ],
});
