import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.offset-rotate'] }, browserslist: 'chrome 45' }],
  reject: [
    {
      code: stripIndent`
        #id {
          offset-rotate: reverse(1px);
        }
      `,
      column: 18,
      endColumn: 30,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.offset-rotate.reverse',
        '"reverse()" function specified as offset-rotate',
        'Chrome 45',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/offset-rotate',
      ),
    },
  ],
});
