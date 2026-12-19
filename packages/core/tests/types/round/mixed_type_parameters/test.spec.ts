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
        features: ['types.round'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { width: round(10px, 3em); }
      `,
      line: 1,
      column: 14,
      endLine: 1,
      endColumn: 30,
      message: messages.rejected(
        'types.round.mixed_type_parameters',
        'mixed type parameters for round()',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/round',
      ),
    },
  ],
});
