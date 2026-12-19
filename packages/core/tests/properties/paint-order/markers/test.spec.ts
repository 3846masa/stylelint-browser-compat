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
        features: ['properties.paint-order'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          paint-order: markers;
        }
      `,
      line: 2,
      column: 16,
      endLine: 2,
      endColumn: 23,
      message: messages.rejected(
        'properties.paint-order.markers',
        '"markers" value specified as paint-order',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/paint-order',
      ),
    },
  ],
});
