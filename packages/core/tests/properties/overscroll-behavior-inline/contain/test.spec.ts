import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.overscroll-behavior-inline'] }, browserslist: 'chrome 76' }],
  reject: [
    {
      code: stripIndent`
        #id {
          overscroll-behavior-inline: contain(1px);
        }
      `,
      column: 31,
      endColumn: 43,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.overscroll-behavior-inline.contain',
        '"contain()" function specified as overscroll-behavior-inline',
        'Chrome 76',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overscroll-behavior-inline',
      ),
    },
  ],
});
