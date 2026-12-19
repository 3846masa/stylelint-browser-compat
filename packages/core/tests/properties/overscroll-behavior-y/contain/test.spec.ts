import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.overscroll-behavior-y'] }, browserslist: 'chrome 62' }],
  reject: [
    {
      code: stripIndent`
        #id {
          overscroll-behavior-y: contain(1px);
        }
      `,
      column: 26,
      endColumn: 38,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.overscroll-behavior-y.contain',
        '"contain()" function specified as overscroll-behavior-y',
        'Chrome 62',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overscroll-behavior-y',
      ),
    },
  ],
});
