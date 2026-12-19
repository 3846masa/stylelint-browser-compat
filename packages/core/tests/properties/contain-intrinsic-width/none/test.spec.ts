import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 97' }],
  reject: [
    {
      code: stripIndent`
        #id {
          contain-intrinsic-width: none;
        }
      `,
      column: 28,
      endColumn: 32,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.contain-intrinsic-width.none',
        '"none" value specified as contain-intrinsic-width',
        'Chrome 97',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/contain-intrinsic-width',
      ),
    },
  ],
});
