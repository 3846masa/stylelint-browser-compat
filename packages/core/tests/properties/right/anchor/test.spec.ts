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
        features: ['properties.right'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          right: anchor;
        }
      `,
      line: 2,
      column: 10,
      endLine: 2,
      endColumn: 16,
      message: messages.rejected(
        'properties.right.anchor',
        '"anchor" value specified as right',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/right',
      ),
    },
  ],
});
