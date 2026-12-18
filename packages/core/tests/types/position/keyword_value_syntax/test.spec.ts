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
          'properties.background-position',
          'properties.background-position.left',
          'properties.background-position.side-relative_values',
          'types.position',
        ],
      },
      browserslist: 'ie 8',
    },
  ],
  accept: [
    {
      code: stripIndent`
        #id { background-position: left 10px; }
      `,
    },
  ],
});
