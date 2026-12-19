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
        features: ['properties.border-right-style'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          border-right-style: hidden;
        }
      `,
      line: 2,
      column: 23,
      endLine: 2,
      endColumn: 29,
      message: messages.rejected(
        'properties.border-right-style.hidden',
        '"hidden" value specified as border-right-style',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-right-style',
      ),
    },
  ],
});
