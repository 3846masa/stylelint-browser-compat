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
        features: ['properties.inset-block'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          inset-block: anchor-size;
        }
      `,
      line: 2,
      column: 16,
      endLine: 2,
      endColumn: 27,
      message: messages.rejected(
        'properties.inset-block.anchor-size',
        '"anchor-size" value specified as inset-block',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inset-block',
      ),
    },
  ],
});
