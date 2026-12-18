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
        features: ['properties', 'properties.place-content'],
      },
      browserslist: 'edge 12',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          display: grid;
          place-content: center;
        }
      `,
      line: 3,
      column: 3,
      endLine: 3,
      endColumn: 16,
      message: messages.rejected(
        'properties.place-content.context_grid',
        '"place-content" in grid layout',
        'Edge 12. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/place-content',
        '',
      ),
    },
    {
      code: stripIndent`
        #id {
          display: grid;
          place-content: center;
        }
      `,
      line: 3,
      column: 18,
      endLine: 3,
      endColumn: 24,
      message: messages.rejected(
        'properties.place-content.center',
        '"center" value specified as place-content',
        'Edge 12. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/place-content',
        '',
      ),
    },
  ],
});
