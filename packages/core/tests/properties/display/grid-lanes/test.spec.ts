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
        features: ['properties.display'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          display: grid-lanes;
        }
      `,
      line: 2,
      column: 12,
      endLine: 2,
      endColumn: 22,
      message: messages.rejected(
        'properties.display.grid-lanes',
        '"grid-lanes" value specified as display',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/display',
      ),
    },
  ],
});
