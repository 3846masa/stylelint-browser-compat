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
        features: ['properties.border-top-width'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          border-top-width: medium;
        }
      `,
      line: 2,
      column: 21,
      endLine: 2,
      endColumn: 27,
      message: messages.rejected(
        'properties.border-top-width.medium',
        '"medium" value specified as border-top-width',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-top-width',
      ),
    },
  ],
});
