/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['properties.border.solid'],
      },
      browserslist: 'ie 8',
    },
  ],
  accept: [
    {
      code: stripIndent`
        #id { border: 1px solid red; }
      `,
    },
  ],
});
