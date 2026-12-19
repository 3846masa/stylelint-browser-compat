/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.transition', 'types.time'] }, browserslist: 'ie 8' }],
  accept: [
    {
      code: stripIndent`
        #id {
          transition: background-image 1s;
        }
      `,
    },
  ],
});
