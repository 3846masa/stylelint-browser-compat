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
        features: ['properties.border-block-end'],
      },
      browserslist: 'ie 11',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          border-block-end: currentColor;
        }
      `,
      line: 2,
      column: 21,
      endLine: 2,
      endColumn: 33,
      message: messages.rejected(
        'properties.border-block-end.currentColor',
        '"currentColor" value specified as border-block-end',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-block-end',
      ),
    },
  ],
});
