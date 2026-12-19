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
        features: ['properties.inset-block-start'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          inset-block-start: anchor-size;
        }
      `,
      line: 2,
      column: 22,
      endLine: 2,
      endColumn: 33,
      message: messages.rejected(
        'properties.inset-block-start.anchor-size',
        '"anchor-size" value specified as inset-block-start',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inset-block-start',
      ),
    },
  ],
});
