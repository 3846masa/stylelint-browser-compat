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
        features: ['properties.marker-mid'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          marker-mid: none;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 19,
      message: messages.rejected(
        'properties.marker-mid.none',
        '"none" value specified as marker-mid',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/marker-mid',
      ),
    },
  ],
});
