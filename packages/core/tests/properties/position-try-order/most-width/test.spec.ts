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
        features: ['properties.position-try-order'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          position-try-order: most-width;
        }
      `,
      line: 2,
      column: 23,
      endLine: 2,
      endColumn: 33,
      message: messages.rejected(
        'properties.position-try-order.most-width',
        '"most-width" value specified as position-try-order',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-try-order',
      ),
    },
  ],
});
