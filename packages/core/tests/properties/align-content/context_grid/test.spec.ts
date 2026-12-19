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
        features: ['properties', 'properties.align-content'],
      },
      browserslist: 'edge 12',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          display: grid;
          align-content: center;
        }
      `,
      line: 3,
      column: 3,
      endLine: 3,
      endColumn: 16,
      message: messages.rejected(
        'properties.align-content.context_grid',
        '"align-content" in grid layout',
        'Edge 12. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-content',
        '',
      ),
    },
  ],
});
