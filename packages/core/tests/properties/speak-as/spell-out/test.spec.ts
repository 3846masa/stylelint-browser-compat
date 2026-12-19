import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.speak-as'] }, browserslist: 'safari 11' }],
  reject: [
    {
      code: stripIndent`
        #id {
          speak-as: spell-out(1px);
        }
      `,
      column: 13,
      endColumn: 27,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.speak-as.spell-out',
        '"spell-out()" function specified as speak-as',
        'Safari 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/speak-as',
      ),
    },
  ],
});
