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
        features: ['properties', 'properties.justify-self'],
      },
      browserslist: 'edge 12',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          display: grid;
          justify-self: center;
        }
      `,
      line: 3,
      column: 3,
      endLine: 3,
      endColumn: 15,
      message: messages.rejected(
        'properties.justify-self.context_grid',
        '"justify-self" in grid layout',
        'Edge 12. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/justify-self',
        '',
      ),
    },
    {
      code: stripIndent`
        #id {
          display: grid;
          justify-self: center;
        }
      `,
      line: 3,
      column: 17,
      endLine: 3,
      endColumn: 23,
      message: messages.rejected(
        'properties.justify-self.center',
        '"center" value specified as justify-self',
        'Edge 12. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/justify-self',
        '',
      ),
    },
  ],
});
