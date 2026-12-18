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
        features: ['properties', 'properties.align-items'],
      },
      browserslist: 'edge 12',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          display: grid;
          align-items: center;
        }
      `,
      line: 3,
      column: 3,
      endLine: 3,
      endColumn: 14,
      message: messages.rejected(
        'properties.align-items.context_grid',
        '"align-items" in grid layout',
        'Edge 12. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-items',
        '',
      ),
    },
  ],
});
