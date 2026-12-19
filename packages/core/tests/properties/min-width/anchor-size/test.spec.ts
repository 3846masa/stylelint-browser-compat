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
        features: ['properties.min-width'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          min-width: anchor-size;
        }
      `,
      line: 2,
      column: 14,
      endLine: 2,
      endColumn: 25,
      message: messages.rejected(
        'properties.min-width.anchor-size',
        '"anchor-size" value specified as min-width',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/min-width',
      ),
    },
  ],
});
