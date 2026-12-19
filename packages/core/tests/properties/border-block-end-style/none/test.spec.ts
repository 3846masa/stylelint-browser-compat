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
        features: ['properties.border-block-end-style'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          border-block-end-style: none;
        }
      `,
      line: 2,
      column: 27,
      endLine: 2,
      endColumn: 31,
      message: messages.rejected(
        'properties.border-block-end-style.none',
        '"none" value specified as border-block-end-style',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block-end-style',
      ),
    },
  ],
});
