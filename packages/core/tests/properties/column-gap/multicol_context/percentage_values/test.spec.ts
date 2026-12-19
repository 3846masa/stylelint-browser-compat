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
        features: ['properties', 'properties.column-gap', 'properties.column-gap.multicol_context'],
      },
      browserslist: 'ie 11',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          column-count: 2;
          column-gap: 50%;
        }
      `,
      line: 3,
      column: 15,
      endLine: 3,
      endColumn: 18,
      message: messages.rejected(
        'properties.column-gap.multicol_context.percentage_values',
        'percentage values for "column-gap" in multicol layout',
        'IE 11. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-gap',
        '',
      ),
    },
  ],
});
