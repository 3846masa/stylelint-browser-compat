import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.overscroll-behavior-block'] }, browserslist: 'chrome 76' }],
  reject: [
    {
      code: stripIndent`
        #id {
          overscroll-behavior-block: contain(1px);
        }
      `,
      column: 30,
      endColumn: 42,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.overscroll-behavior-block.contain',
        '"contain()" function specified as overscroll-behavior-block',
        'Chrome 76',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overscroll-behavior-block',
      ),
    },
  ],
});
