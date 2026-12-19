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
        features: ['properties.border-bottom'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          border-bottom: medium;
        }
      `,
      line: 2,
      column: 18,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'properties.border-bottom.medium',
        '"medium" value specified as border-bottom',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-bottom',
      ),
    },
  ],
});
