/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    { allow: { features: ['properties.font-palette', 'properties.font-palette.dark'] }, browserslist: 'ie 8' },
  ],
  accept: [
    {
      code: stripIndent`
        #id {
          font-palette: dark;
        }
      `,
    },
  ],
});
