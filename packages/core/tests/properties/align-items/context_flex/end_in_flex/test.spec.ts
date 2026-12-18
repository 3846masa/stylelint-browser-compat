/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: [
          'properties.display.flex',
          'properties.align-items.context_flex',
          'properties.align-items',
          'properties.align-items.center',
        ],
      },
      browserslist: 'ie 8',
    },
  ],
  accept: [
    {
      code: stripIndent`
        #id {
          display: flex;
          align-items: center;
        }
      `,
    },
  ],
});
