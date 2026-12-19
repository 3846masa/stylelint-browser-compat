/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['types.random'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { width: random(1px, 10px, fixed 2px); }
      `,
      line: 1,
      column: 32,
      endLine: 1,
      endColumn: 37,
      message: messages.rejected(
        'types.random.fixed',
        '"fixed" argument for random()',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/random',
      ),
    },
  ],
});
