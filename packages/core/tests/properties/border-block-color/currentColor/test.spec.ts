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
        features: ['properties.border-block-color'],
      },
      browserslist: 'ie 11',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          border-block-color: currentColor;
        }
      `,
      line: 2,
      column: 23,
      endLine: 2,
      endColumn: 35,
      message: messages.rejected(
        'properties.border-block-color.currentColor',
        '"currentColor" value specified as border-block-color',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block-color',
      ),
    },
  ],
});
