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
        features: ['properties', 'properties.place-self'],
      },
      browserslist: 'edge 12',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          display: flex;
          place-self: center;
        }
      `,
      line: 3,
      column: 3,
      endLine: 3,
      endColumn: 13,
      message: messages.rejected(
        'properties.place-self.context_flex',
        '"place-self" in flex layout',
        'Edge 12. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/place-self',
        '',
      ),
    },
    {
      code: stripIndent`
        #id {
          display: flex;
          place-self: center;
        }
      `,
      line: 3,
      column: 15,
      endLine: 3,
      endColumn: 21,
      message: messages.rejected(
        'properties.place-self.center',
        '"center" value specified as place-self',
        'Edge 12. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/place-self',
        '',
      ),
    },
  ],
});
