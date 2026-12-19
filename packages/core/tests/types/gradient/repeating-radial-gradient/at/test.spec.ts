/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 25' }],
  reject: [
    {
      code: stripIndent`
        #id {
          background-image: repeating-radial-gradient(circle at 100%, #333, #eee 50%);
        }
      `,
      line: 2,
      column: 54,
      endLine: 2,
      endColumn: 56,
      message: messages.rejected(
        'types.gradient.repeating-radial-gradient.at',
        '"at" syntax for repeating-radial-gradient()',
        'Chrome 25',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/gradient/repeating-radial-gradient',
      ),
    },
  ],
});
