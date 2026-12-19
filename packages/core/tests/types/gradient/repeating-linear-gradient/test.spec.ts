/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'chrome 9',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          background-image: repeating-linear-gradient(#e66465, #e66465 20px, #9198e5 20px, #9198e5 25px);
        }
      `,
      line: 2,
      column: 21,
      endLine: 2,
      endColumn: 97,
      message: messages.rejected(
        'types.gradient.repeating-linear-gradient',
        '"repeating-linear-gradient()" function',
        'Chrome 9',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/gradient/repeating-linear-gradient',
      ),
    },
  ],
});
