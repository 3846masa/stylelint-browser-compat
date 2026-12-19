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
        features: ['properties.border-right'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          border-right: transparent;
        }
      `,
      line: 2,
      column: 17,
      endLine: 2,
      endColumn: 28,
      message: messages.rejected(
        'properties.border-right.transparent',
        '"transparent" value specified as border-right',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-right',
      ),
    },
  ],
});
