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
        features: ['properties.reading-flow'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          reading-flow: grid-order;
        }
      `,
      line: 2,
      column: 17,
      endLine: 2,
      endColumn: 27,
      message: messages.rejected(
        'properties.reading-flow.grid-order',
        '"grid-order" value specified as reading-flow',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/reading-flow',
      ),
    },
  ],
});
