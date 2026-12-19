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
        features: ['types.sign'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { width: sign(10px / 2px); }
      `,
      line: 1,
      column: 14,
      endLine: 1,
      endColumn: 30,
      message: messages.rejected(
        'types.sign.typed_division_produces_unitless_number',
        'typed division in sign()',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/sign',
      ),
    },
  ],
});
