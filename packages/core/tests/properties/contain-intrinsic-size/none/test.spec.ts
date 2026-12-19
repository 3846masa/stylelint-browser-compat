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
          contain-intrinsic-size: none;
        }
      `,
      column: 27,
      endColumn: 31,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.contain-intrinsic-size.none',
        '"none" value specified as contain-intrinsic-size',
        'Chrome 97',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/contain-intrinsic-size',
      ),
    },
  ],
});
