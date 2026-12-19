/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: { features: ['properties.clip-path', 'types.basic-shape.circle', 'properties.clip-path.basic_shape'] },
      browserslist: 'ie 8',
    },
  ],
  accept: [
    {
      code: stripIndent`
        #id {
          clip-path: circle(10px);
        }
      `,
    },
  ],
});
