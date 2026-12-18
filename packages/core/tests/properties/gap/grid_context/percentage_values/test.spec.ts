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
        features: ['properties', 'properties.gap', 'properties.gap.grid_context'],
      },
      browserslist: 'edge 12',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          display: grid;
          gap: 50%;
        }
      `,
      line: 3,
      column: 8,
      endLine: 3,
      endColumn: 11,
      message: messages.rejected(
        'properties.gap.grid_context.percentage_values',
        'percentage values for "gap" in grid layout',
        'Edge 12. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/gap',
        '',
      ),
    },
  ],
});
