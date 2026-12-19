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
        features: ['properties', 'properties.column-gap'],
      },
      browserslist: 'edge 12',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          display: grid;
          column-gap: 1px;
        }
      `,
      line: 3,
      column: 3,
      endLine: 3,
      endColumn: 13,
      message: messages.rejected(
        'properties.column-gap.grid_context',
        '"column-gap" in grid layout',
        'Edge 12. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-gap',
        '',
      ),
    },
  ],
});
