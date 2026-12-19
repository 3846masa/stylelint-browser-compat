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
          contain-intrinsic-height: none;
        }
      `,
      column: 29,
      endColumn: 33,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.contain-intrinsic-height.none',
        '"none" value specified as contain-intrinsic-height',
        'Chrome 97',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/contain-intrinsic-height',
      ),
    },
  ],
});
