/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.flex-grow'] }, browserslist: 'ie 8' }],
  accept: [
    {
      code: stripIndent`
        #id {
          flex-grow: 1;
        }
      `,
    },
  ],
});
