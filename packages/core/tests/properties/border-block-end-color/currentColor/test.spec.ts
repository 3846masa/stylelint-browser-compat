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
        features: ['properties.border-block-end-color'],
      },
      browserslist: 'ie 11',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          border-block-end-color: currentColor;
        }
      `,
      line: 2,
      column: 27,
      endLine: 2,
      endColumn: 39,
      message: messages.rejected(
        'properties.border-block-end-color.currentColor',
        '"currentColor" value specified as border-block-end-color',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block-end-color',
      ),
    },
  ],
});
