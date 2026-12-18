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
        features: ['properties', 'properties.place-items'],
      },
      browserslist: 'edge 12',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          display: flex;
          place-items: center;
        }
      `,
      line: 3,
      column: 3,
      endLine: 3,
      endColumn: 14,
      message: messages.rejected(
        'properties.place-items.context_flex',
        '"place-items" in flex layout',
        'Edge 12. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/place-items',
        '',
      ),
    },
    {
      code: stripIndent`
        #id {
          display: flex;
          place-items: center;
        }
      `,
      line: 3,
      column: 16,
      endLine: 3,
      endColumn: 22,
      message: messages.rejected(
        'properties.place-items.center',
        '"center" value specified as place-items',
        'Edge 12. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/place-items',
        '',
      ),
    },
  ],
});
