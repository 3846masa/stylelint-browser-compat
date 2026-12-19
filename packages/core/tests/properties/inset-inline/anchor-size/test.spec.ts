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
        features: ['properties.inset-inline'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          inset-inline: anchor-size;
        }
      `,
      line: 2,
      column: 17,
      endLine: 2,
      endColumn: 28,
      message: messages.rejected(
        'properties.inset-inline.anchor-size',
        '"anchor-size" value specified as inset-inline',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inset-inline',
      ),
    },
  ],
});
