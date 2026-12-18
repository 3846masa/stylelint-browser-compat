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
        features: ['properties.position-visibility'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          position-visibility: no-overflow;
        }
      `,
      line: 2,
      column: 24,
      endLine: 2,
      endColumn: 35,
      message: messages.rejected(
        'properties.position-visibility.no-overflow',
        '"no-overflow" value specified as position-visibility',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-visibility',
      ),
    },
  ],
});
