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
          background-image: radial-gradient(circle at 100%, #333, #333 50%, #eee 75%, #333 75%);
        }
      `,
      line: 2,
      column: 44,
      endLine: 2,
      endColumn: 46,
      message: messages.rejected(
        'types.gradient.radial-gradient.at',
        '"at" syntax for radial-gradient()',
        'Chrome 25',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/gradient/radial-gradient',
      ),
    },
  ],
});
