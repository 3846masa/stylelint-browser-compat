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
        features: ['properties.inset-block-end'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          inset-block-end: anchor-size;
        }
      `,
      line: 2,
      column: 20,
      endLine: 2,
      endColumn: 31,
      message: messages.rejected(
        'properties.inset-block-end.anchor-size',
        '"anchor-size" value specified as inset-block-end',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inset-block-end',
      ),
    },
  ],
});
