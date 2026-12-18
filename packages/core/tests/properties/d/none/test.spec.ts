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
        features: ['properties.d'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          d: none;
        }
      `,
      line: 2,
      column: 6,
      endLine: 2,
      endColumn: 10,
      message: messages.rejected(
        'properties.d.none',
        '"none" value specified as d',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/d',
      ),
    },
  ],
});
