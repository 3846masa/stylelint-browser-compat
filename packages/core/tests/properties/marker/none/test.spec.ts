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
        features: ['properties.marker'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          marker: none;
        }
      `,
      line: 2,
      column: 11,
      endLine: 2,
      endColumn: 15,
      message: messages.rejected(
        'properties.marker.none',
        '"none" value specified as marker',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/marker',
      ),
    },
  ],
});
