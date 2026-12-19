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
        features: ['properties.block-size'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          block-size: anchor-size;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'properties.block-size.anchor-size',
        '"anchor-size" value specified as block-size',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/block-size',
      ),
    },
  ],
});
