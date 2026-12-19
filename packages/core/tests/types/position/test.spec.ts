/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['properties.background-position.left', 'properties.background-position.top'],
      },
      browserslist: 'ie 8',
    },
  ],
  accept: [
    {
      code: stripIndent`
        #id { background-position: left top; }
      `,
    },
  ],
});
