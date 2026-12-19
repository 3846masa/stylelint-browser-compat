/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'chrome 12',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          background-image: radial-gradient(#e66465, #9198e5);
        }
      `,
      line: 2,
      column: 21,
      endLine: 2,
      endColumn: 54,
      message: messages.rejected(
        'types.gradient.radial-gradient',
        '"radial-gradient()" function',
        'Chrome 12',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/gradient/radial-gradient',
      ),
    },
  ],
});
