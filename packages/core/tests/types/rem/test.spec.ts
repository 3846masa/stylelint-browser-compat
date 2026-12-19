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
        features: ['types'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { width: rem(10px, 16px); }
      `,
      line: 1,
      column: 14,
      endLine: 1,
      endColumn: 29,
      message: messages.rejected(
        'types.rem',
        '"rem()" function',
        'IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Values/rem',
        '',
      ),
    },
  ],
});
