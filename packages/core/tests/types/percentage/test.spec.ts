/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['properties.width'],
      },
      browserslist: '>= 0%, not android < 4.4',
    },
  ],
  accept: [
    {
      code: stripIndent`
        #id {
          width: 100%;
        }
      `,
    },
  ],
});
