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
        features: ['properties.border-block-width'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          border-block-width: medium;
        }
      `,
      line: 2,
      column: 23,
      endLine: 2,
      endColumn: 29,
      message: messages.rejected(
        'properties.border-block-width.medium',
        '"medium" value specified as border-block-width',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block-width',
      ),
    },
  ],
});
