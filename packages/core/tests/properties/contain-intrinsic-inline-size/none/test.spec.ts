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
          contain-intrinsic-inline-size: none;
        }
      `,
      column: 34,
      endColumn: 38,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.contain-intrinsic-inline-size.none',
        '"none" value specified as contain-intrinsic-inline-size',
        'Chrome 97',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/contain-intrinsic-inline-size',
      ),
    },
  ],
});
