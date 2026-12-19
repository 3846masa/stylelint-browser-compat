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
        features: ['properties.width'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          width: anchor-size;
        }
      `,
      line: 2,
      column: 10,
      endLine: 2,
      endColumn: 21,
      message: messages.rejected(
        'properties.width.anchor-size',
        '"anchor-size" value specified as width',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/width',
      ),
    },
  ],
});
