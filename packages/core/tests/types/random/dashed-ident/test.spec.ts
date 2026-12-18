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
        #id { width: random(--x); }
      `,
      line: 1,
      column: 21,
      endLine: 1,
      endColumn: 24,
      message: messages.rejected(
        'types.random.dashed-ident',
        '"--x" argument for random()',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/random',
      ),
    },
  ],
});
