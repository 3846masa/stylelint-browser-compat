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
        features: ['properties.border-block'],
      },
      browserslist: 'ie 11',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          border-block: currentColor;
        }
      `,
      line: 2,
      column: 17,
      endLine: 2,
      endColumn: 29,
      message: messages.rejected(
        'properties.border-block.currentColor',
        '"currentColor" value specified as border-block',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block',
      ),
    },
  ],
});
