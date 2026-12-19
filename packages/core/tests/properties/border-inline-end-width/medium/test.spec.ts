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
        features: ['properties.border-inline-end-width'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          border-inline-end-width: medium;
        }
      `,
      line: 2,
      column: 28,
      endLine: 2,
      endColumn: 34,
      message: messages.rejected(
        'properties.border-inline-end-width.medium',
        '"medium" value specified as border-inline-end-width',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-inline-end-width',
      ),
    },
  ],
});
